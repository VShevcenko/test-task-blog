import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { RootState, AppDispatch } from '@/store';
import { 
  fetchPosts, 
  fetchPostById, 
  createPost, 
  updatePost, 
  deletePost,
  clearError,
  setCurrentPost,
  clearCurrentPost
} from '@/store/slices/blogSlice';
import { BlogPost, CreatePostData } from '@/types';

export const useBlog = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { posts, currentPost, loading, error } = useSelector((state: RootState) => state.blog);

  const getPosts = useCallback(async (): Promise<BlogPost[]> => {
    const result = await dispatch(fetchPosts());
    if (result.meta.requestStatus === 'rejected') {
      throw new Error(result.payload as string);
    }

    return result.payload as BlogPost[];
  }, [dispatch]);

  const getPostById = useCallback(async (postId: string) => {
    return await dispatch(fetchPostById(postId));
  }, [dispatch]);

  const addPost = useCallback(async (postData: CreatePostData) => {
    return await dispatch(createPost(postData));
  }, [dispatch]);

  const editPost = useCallback(async (postId: string, postData: Partial<CreatePostData>) => {
    return await dispatch(updatePost({ postId, postData }));
  }, [dispatch]);

  const removePost = useCallback(async (postId: string) => {
    return await dispatch(deletePost(postId));
  }, [dispatch]);

  const clearBlogError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const setCurrentBlogPost = useCallback((post: any) => {
    dispatch(setCurrentPost(post));
  }, [dispatch]);

  const clearCurrentBlogPost = useCallback(() => {
    dispatch(clearCurrentPost());
  }, [dispatch]);

  return {
    posts,
    currentPost,
    loading,
    error,
    getPosts,
    getPostById,
    addPost,
    editPost,
    removePost,
    clearBlogError,
    setCurrentBlogPost,
    clearCurrentBlogPost,
  };
};
