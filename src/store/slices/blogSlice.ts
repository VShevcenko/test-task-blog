import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  limit,
  where,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { BlogPost, BlogState, CreatePostData } from '@/types';

const initialState: BlogState = {
  posts: [],
  currentPost: null,
  loading: false,
  error: null,
};

// Async thunks
export const fetchPosts = createAsyncThunk(
  'blog/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const postsQuery = query(
        collection(db, 'posts'),
        orderBy('publishedAt', 'desc'),
        limit(20)
      );
      const querySnapshot = await getDocs(postsQuery);
      const posts: BlogPost[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        posts.push({
          id: doc.id,
          ...data,
          publishedAt: data.publishedAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
        } as BlogPost);
      });
      
      return posts;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchPostById = createAsyncThunk(
  'blog/fetchPostById',
  async (postId: string, { rejectWithValue }) => {
    try {
      const postDoc = await getDocs(query(
        collection(db, 'posts'),
        where('__name__', '==', postId)
      ));
      
      if (postDoc.empty) {
        throw new Error('Post not found');
      }
      
      const doc = postDoc.docs[0];
      const data = doc.data();
      
      return {
        id: doc.id,
        ...data,
        publishedAt: data.publishedAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as BlogPost;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createPost = createAsyncThunk(
  'blog/createPost',
  async (postData: CreatePostData, { getState, rejectWithValue }) => {
    try {
      const state = getState() as any;
      const user = state.auth.user;
      
      if (!user) {
        throw new Error('User not authenticated');
      }
      
      const excerpt = postData.content.substring(0, 150) + '...';
      const readTime = Math.ceil(postData.content.split(' ').length / 200);
      
      const newPost = {
        ...postData,
        authorId: user.uid,
        authorName: user.displayName || user.email,
        excerpt,
        readTime,
        publishedAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      };
      
      const docRef = await addDoc(collection(db, 'posts'), newPost);
      
      return {
        id: docRef.id,
        ...newPost,
        publishedAt: newPost.publishedAt.toDate(),
        updatedAt: newPost.updatedAt.toDate(),
      } as BlogPost;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  'blog/updatePost',
  async ({ postId, postData }: { postId: string; postData: Partial<CreatePostData> }, { rejectWithValue }) => {
    try {
      const updateData = {
        ...postData,
        updatedAt: Timestamp.now(),
      };
      
      if (postData.content) {
        updateData.excerpt = postData.content.substring(0, 150) + '...';
        updateData.readTime = Math.ceil(postData.content.split(' ').length / 200);
      }
      
      await updateDoc(doc(db, 'posts', postId), updateData);
      
      return { id: postId, ...updateData };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deletePost = createAsyncThunk(
  'blog/deletePost',
  async (postId: string, { rejectWithValue }) => {
    try {
      await deleteDoc(doc(db, 'posts', postId));
      return postId;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentPost: (state, action: PayloadAction<BlogPost | null>) => {
      state.currentPost = action.payload;
    },
    clearCurrentPost: (state) => {
      state.currentPost = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch post by ID
      .addCase(fetchPostById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPost = action.payload;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create post
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      })
      // Update post
      .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.posts.findIndex(post => post.id === action.payload.id);
        if (index !== -1) {
          state.posts[index] = { ...state.posts[index], ...action.payload };
        }
        if (state.currentPost?.id === action.payload.id) {
          state.currentPost = { ...state.currentPost, ...action.payload };
        }
      })
      // Delete post
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(post => post.id !== action.payload);
        if (state.currentPost?.id === action.payload) {
          state.currentPost = null;
        }
      });
  },
});

export const { clearError, setCurrentPost, clearCurrentPost } = blogSlice.actions;
export default blogSlice.reducer;
