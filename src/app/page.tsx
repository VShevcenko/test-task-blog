'use client';

import React from 'react';
import useSWR from 'swr';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { BlogCard } from '@/components/BlogCard';
import { useBlog } from '@/hooks/useBlog';
import { useAuth } from '@/hooks/useAuth';
import { BlogPost } from '@/types';

export default function HomePage() {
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

  const featuredPosts = displayPosts.slice(0, 6);

  return (
    <Box>
      <Header />
      
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          py: { xs: 8, md: 12 },
          px: 2,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: 'center',
              maxWidth: 800,
              mx: 'auto',
            }}
          >
            <Typography
              variant={isMobile ? 'h3' : 'h2'}
              component="h1"
              gutterBottom
              sx={{ fontWeight: 700, mb: 3 }}
            >
              Welcome to Test Task Blog
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              {!isAuthenticated ? (
                <>
                  <Button
                    component={Link}
                    href="/register"
                    variant="contained"
                    size="large"
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      '&:hover': {
                        bgcolor: 'grey.100',
                      },
                    }}
                  >
                    Get Started
                  </Button>
                  <Button
                    component={Link}
                    href="/blog"
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: 'rgba(255,255,255,0.5)',
                      color: 'white',
                      '&:hover': {
                        borderColor: 'white',
                        bgcolor: 'rgba(255,255,255,0.1)',
                      },
                    }}
                  >
                    Explore Blog
                  </Button>
                </>
              ) : (
                <Button
                  component={Link}
                  href="/create-post"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    '&:hover': {
                      bgcolor: 'grey.100',
                    },
                  }}
                >
                  Create Your Post
                </Button>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Featured Posts Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant={isMobile ? 'h4' : 'h3'}
            component="h2"
            gutterBottom
            sx={{ fontWeight: 600 }}
          >
            Featured Posts
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: 'auto' }}
          >
            Discover the latest stories
          </Typography>
        </Box>

        {loading ? (
          <Grid container spacing={3}>
            {[...Array(6)].map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Paper
                  sx={{
                    height: 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'grey.100',
                  }}
                >
                  <Typography color="text.secondary">Loading...</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : featuredPosts.length > 0 ? (
          <Grid container spacing={3}>
            {featuredPosts.map((post) => (
              <Grid item xs={12} sm={6} md={4} key={post.id}>
                <BlogCard post={post} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="text.secondary" variant="h6">
              No posts yet. Be the first to create one!
            </Typography>
            {isAuthenticated && (
              <Button
                component={Link}
                href="/create-post"
                variant="contained"
                size="large"
                sx={{ mt: 2 }}
              >
                Create Post
              </Button>
            )}
          </Box>
        )}

        {featuredPosts.length > 0 && (
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button
              component={Link}
              href="/blog"
              variant="outlined"
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              View All Posts
            </Button>
          </Box>
        )}

        {/* Firebase Test Section - Only show if there are issues */}
        <Box sx={{ mt: 8 }}>
        </Box>
      </Container>
    </Box>
  );
}
