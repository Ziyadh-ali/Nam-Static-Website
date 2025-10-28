import { Container, Typography, Box, Grid, Card, CardContent } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { RestaurantMenu, EmojiObjects, CheckCircle } from '@mui/icons-material';

export default function About() {
  const { t } = useTranslation();

  const sections = [
    {
      icon: <RestaurantMenu sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: t('about.story.title'),
      content: t('about.story.content'),
    },
    {
      icon: <EmojiObjects sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: t('about.mission.title'),
      content: t('about.mission.content'),
    },
    {
      icon: <CheckCircle sx={{ fontSize: 50, color: 'primary.main' }} />,
      title: t('about.commitment.title'),
      content: t('about.commitment.content'),
    },
  ];

  return (
    <>
      <Box
        sx={{
          backgroundColor: 'primary.main',
          color: 'white',
          py: 6,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" gutterBottom sx={{ fontWeight: 700 }}>
            {t('about.title')}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {sections.map((section, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  p: 2,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                  {section.icon}
                </Box>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                    {section.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                    {section.content}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            mt: 8,
            p: 4,
            backgroundColor: '#f5f5f5',
            borderRadius: 2,
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
            100% Halal Certified
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
            All our products are certified halal and sourced from trusted suppliers who meet the highest standards of quality and religious requirements.
          </Typography>
        </Box>
      </Container>
    </>
  );
}
