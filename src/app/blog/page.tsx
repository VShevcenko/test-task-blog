'use client';

import React from 'react';
import useSWR from 'swr';
import {
  Box,
  Container,
  Typography,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Header } from '@/components/Header';
import { BlogCard } from '@/components/BlogCard';
import { useBlog } from '@/hooks/useBlog';
import { useAuth } from '@/hooks/useAuth';
import { BlogPost } from '@/types';

export default function BlogPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { getPosts, posts, loading } = useBlog();
  const { isAuthenticated } = useAuth();

  const { data: swrPosts } = useSWR<BlogPost[]>('posts', getPosts, {
    fallbackData: posts,
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    refreshInterval: 60000,
  });

  const displayPosts = swrPosts || posts;

  return (
    <Box>
      <Header />
      
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {/* Page Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant={isMobile ? 'h4' : 'h3'}
            component="h1"
            gutterBottom
            sx={{ fontWeight: 600 }}
          >
            Blog
          </Typography>
        </Box>
        {loading && (!displayPosts || displayPosts.length === 0) ? (
          <Grid container spacing={3}>
            {[...Array(6)].map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box
                  sx={{
                    height: 400,
                    bgcolor: 'grey.100',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography color="text.secondary">Loading...</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        ) : displayPosts.length > 0 ? (
          <Grid container spacing={3}>
            {displayPosts.map((post) => (
              <Grid item xs={12} sm={6} md={4} key={post.id}>
                <BlogCard post={post} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No posts found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              No posts have been created yet.
            </Typography>
            {isAuthenticated && (
              <Typography variant="body1" color="primary" sx={{ mt: 2 }}>
                Be the first to create a post!
              </Typography>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}
