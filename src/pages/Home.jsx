import { Box, Container, Typography, Button, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Star, LocalShipping, VerifiedUser } from '@mui/icons-material';

export default function Home() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const features = [
    {
      icon: <Star sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: t('home.features.quality.title'),
      description: t('home.features.quality.description'),
    },
    {
      icon: <LocalShipping sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: t('home.features.fresh.title'),
      description: t('home.features.fresh.description'),
    },
    {
      icon: <VerifiedUser sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: t('home.features.halal.title'),
      description: t('home.features.halal.description'),
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #b71c1c 0%, #7f0000 100%)',
          color: 'white',
          py: { xs: 10, md: 14 },
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative blur background */}
        <Box
          sx={{
            position: 'absolute',
            top: '-20%',
            left: '-20%',
            width: '140%',
            height: '140%',
            background:
              'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)',
            filter: 'blur(40px)',
            zIndex: 0,
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          {/* Hero Image */}
          <Box
            component="img"
            src={
              i18n.language === 'ar'
                ? '/logos/NAM-1[1]-4[1]_page-0001.jpg'
                : '/logos/NAM-1[1]-3[1]_page-0001.jpg'
            }
            alt="NAM Meat Shop Hero Logo"
            sx={{
              height: { xs: 140, sm: 180, md: 220 },
              width: 'auto',
              mb: 4,
              objectFit: 'contain',
              mx: 'auto',
              display: 'block',
              opacity: 0.95,
              filter: 'drop-shadow(0 0 25px rgba(255,255,255,0.2))',
              transition: 'transform 0.6s ease, opacity 0.6s ease',
              '&:hover': {
                transform: 'scale(1.04)',
                opacity: 1,
                filter: 'drop-shadow(0 0 35px rgba(255,255,255,0.3))',
              },
            }}
          />

          <Typography
            variant="h5"
            gutterBottom
            sx={{ mb: 1, opacity: 0.95, fontWeight: 500 }}
          >
            {t('home.hero.subtitle')}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 4,
              opacity: 0.9,
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            {t('home.hero.tagline')}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/products')}
              sx={{
                backgroundColor: 'white',
                color: 'primary.main',
                fontWeight: 600,
                px: 3,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.9)',
                },
              }}
            >
              {t('home.hero.shopNow')}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/contact')}
              sx={{
                borderColor: 'white',
                color: 'white',
                fontWeight: 600,
                px: 3,
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              {t('home.hero.contactUs')}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* FEATURES SECTION */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 3,
                  borderRadius: 3,
                  boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                  },
                }}
              >
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA SECTION */}
      <Box sx={{ backgroundColor: '#f5f5f5', py: 10 }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 600 }}>
            {t('home.cta.title')}
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
            {t('home.cta.description')}
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/contact')}
            sx={{ px: 4, py: 1.2, fontWeight: 600 }}
          >
            {t('home.cta.button')}
          </Button>
        </Container>
      </Box>
    </>
  );
}
