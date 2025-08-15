'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  useTheme,
  useMediaQuery,
  Alert,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Save as SaveIcon } from '@mui/icons-material';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { useBlog } from '@/hooks/useBlog';
import { useAuth } from '@/hooks/useAuth';
import { createPostSchema } from '@/validation/schemas';
import { CreatePostData } from '@/types';
import { useParams, useRouter } from 'next/navigation';

export default function CreatePostPage() {
  const params = useParams();
  const postId = params.id as string;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { getPostById, currentPost, editPost, loading, error } = useBlog();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (postId && !currentPost && !loading) {
      getPostById(postId);
    }
  }, [postId, currentPost, loading, getPostById]);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<CreatePostData & { id: string, updatedAt: string }>({
    resolver: zodResolver(createPostSchema),
    mode: 'onChange',
    defaultValues: {
      id: postId,
      title: currentPost?.title || '',
      content: currentPost?.content || '',
      featuredImage: currentPost?.featuredImage || '',
      updatedAt: new Date().toISOString(),
    },
  });

  const watchedTitle = watch('title');
  const watchedContent = watch('content');

  const onSubmit = async (data: CreatePostData) => {
    try {
      const result = await editPost(postId, data);
      if (result.meta.requestStatus === 'fulfilled') {
        router.push('/blog');
      }
    } catch (error) {
      console.error('Failed to update post:', error);
    }
  };

  if (!isAuthenticated) {
    return (
      <Box>
        <Header />
        <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Access Denied
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            You must be logged in to create a post.
          </Typography>
          <Button
            component={Link}
            href="/login"
            variant="contained"
            size="large"
          >
            Go to Login
          </Button>
        </Container>
      </Box>
    );
  }

  return (
    <Box>
      <Header />
      
      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Button
            component={Link}
            href="/blog"
            startIcon={<ArrowBackIcon />}
            sx={{ mb: 2 }}
          >
            Back to Blog
          </Button>
          <Typography
            variant={isMobile ? 'h4' : 'h3'}
            component="h1"
            gutterBottom
            sx={{ fontWeight: 600 }}
          >
            Create New Post
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Share your thoughts and experiences with the community
          </Typography>
        </Box>

        {/* Create Post Form */}
        <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Title Field */}
            <TextField
              fullWidth
              label="Post Title"
              placeholder="Enter a compelling title for your post"
              {...register('title')}
              error={!!errors.title}
              helperText={errors.title?.message || `${watchedTitle?.length || 0}/100 characters`}
              sx={{ mb: 3 }}
              inputProps={{ maxLength: 100 }}
            />

            {/* Content Field */}
            <TextField
              fullWidth
              label="Post Content"
              placeholder="Write your post content here..."
              {...register('content')}
              error={!!errors.content}
              helperText={errors.content?.message || `${watchedContent?.length || 0} characters`}
              multiline
              rows={12}
              sx={{ mb: 3 }}
            />

            {/* Featured Image Field */}
            <TextField
              fullWidth
              label="Featured Image URL (Optional)"
              placeholder="https://example.com/image.jpg"
              autoComplete="off"
              {...register('featuredImage')}
              error={!!errors.featuredImage}
              helperText={errors.featuredImage?.message || 'Add a featured image to make your post more engaging'}
              sx={{ mb: 4 }}
            />

            {/* Error Display */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* Submit Button */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                component={Link}
                href="/blog"
                variant="outlined"
                size="large"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<SaveIcon />}
                disabled={loading || !isValid}
              >
                {loading ? 'Updating...' : 'Update Post'}
              </Button>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
