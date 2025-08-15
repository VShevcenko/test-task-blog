'use client';

import React, { useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  useTheme,
  useMediaQuery,
  Skeleton,
  Alert,
  Button,
} from '@mui/material';
import {
  AccessTime as AccessTimeIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { useBlog } from '@/hooks/useBlog';
import { useAuth } from '@/hooks/useAuth';
import useSWR from 'swr';

export default function BlogPostPage() {
  const params = useParams();
  const postId = params.id as string;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { getPostById, currentPost, loading, error, clearBlogError } = useBlog();
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  // Fetch post using SWR
  const { data: swrPost, error: swrError } = useSWR(
    postId ? `post-${postId}` : null,
    () => getPostById(postId),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    }
  );

  useEffect(() => {
    if (postId && !currentPost && !loading) {
      getPostById(postId);
    }
  }, [postId, currentPost, loading, getPostById]);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (loading) {
    return (
      <Box>
        <Header />
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
            <Skeleton variant="text" height={60} sx={{ mb: 2 }} />
            <Skeleton variant="text" height={40} sx={{ mb: 3 }} />
            <Skeleton variant="rectangular" height={300} sx={{ mb: 3 }} />
            <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
            <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
            <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
            <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
            <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
          </Paper>
        </Container>
      </Box>
    );
  }

  if (error || swrError) {
    return (
      <Box>
        <Header />
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Alert severity="error" sx={{ mb: 3 }} onClose={clearBlogError}>
            {error || 'Failed to load post. Please try again later.'}
          </Alert>
          <Button
            component={Link}
            href="/blog"
            variant="outlined"
            startIcon={<ArrowBackIcon />}
          >
            Back to Blog
          </Button>
        </Container>
      </Box>
    );
  }

  if (!currentPost) {
    return (
      <Box>
        <Header />
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Typography variant="h4" gutterBottom>
            Post Not Found
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            The post you're looking for doesn't exist or has been removed.
          </Typography>
          <Button
            component={Link}
            href="/blog"
            variant="outlined"
            startIcon={<ArrowBackIcon />}
          >
            Back to Blog
          </Button>
        </Container>
      </Box>
    );
  }

  return (
    <Box>
      <Header />
      
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
          {/* Back Button */}
          <Box sx={{ mb: 3 }}>
            <Button
              component={Link}
              href="/blog"
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              size="small"
            >
              Back to Blog
            </Button>
          </Box>

          {/* Post Header */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant={isMobile ? 'h4' : 'h3'}
              component="h1"
              gutterBottom
              sx={{ fontWeight: 700, lineHeight: 1.3 }}
            >
              {currentPost.title}
            </Typography>

            {/* Post Meta */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                mb: 3,
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {currentPost.authorName}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary">
                  {formatDate(currentPost.publishedAt)}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccessTimeIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary">
                  {currentPost.readTime} min read
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Featured Image */}
          {currentPost.featuredImage && (
            <Box sx={{ mb: 4, textAlign: 'center' }}>
              <img
                src={currentPost.featuredImage}
                alt={currentPost.title}
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  borderRadius: theme.shape.borderRadius,
                  maxHeight: '500px',
                  objectFit: 'cover',
                }}
              />
            </Box>
          )}

          {/* Post Content */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.8,
                fontSize: '1.1rem',
                '& p': { mb: 2 },
                '& h2, & h3, & h4': { mt: 4, mb: 2, fontWeight: 600 },
                '& ul, & ol': { mb: 2, pl: 3 },
                '& li': { mb: 1 },
                '& blockquote': {
                  borderLeft: `4px solid ${theme.palette.primary.main}`,
                  pl: 2,
                  ml: 0,
                  fontStyle: 'italic',
                  color: 'text.secondary',
                },
              }}
            >
              {currentPost.content.split('\n').map((paragraph, index) => (
                <Box key={index} component="p">
                  {paragraph}
                </Box>
              ))}
            </Typography>
          </Box>

          {/* Post Footer */}
          <Box
            sx={{
              borderTop: `1px solid ${theme.palette.divider}`,
              pt: 3,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="body2" color="text.secondary">
                Published on {formatDate(currentPost.publishedAt)} at {formatTime(currentPost.publishedAt)}
              </Typography>
              {currentPost.updatedAt > currentPost.publishedAt && (
                <Typography variant="body2" color="text.secondary">
                  Last updated on {formatDate(currentPost.updatedAt)}
                </Typography>
              )}
            </Box>

            {isAuthenticated && user?.uid === currentPost.authorId && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  size="small"
                  component={Link}
                  href={`/edit-post/${currentPost.id}`}
                >
                  Edit Post
                </Button>
              </Box>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
