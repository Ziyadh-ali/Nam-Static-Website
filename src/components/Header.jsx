import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Box,
  Container,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Menu as MenuIcon, Language as LanguageIcon } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);
  const [langMenuAnchor, setLangMenuAnchor] = useState(null);

  const navItems = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.products'), path: '/products' },
    { label: t('nav.gallery'), path: '/gallery' },
    { label: t('nav.contact'), path: '/contact' },
  ];

  const handleMobileMenuOpen = (event) => setMobileMenuAnchor(event.currentTarget);
  const handleMobileMenuClose = () => setMobileMenuAnchor(null);
  const handleLangMenuOpen = (event) => setLangMenuAnchor(event.currentTarget);
  const handleLangMenuClose = () => setLangMenuAnchor(null);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.dir = lng === 'ar' ? 'rtl' : 'ltr';
    handleLangMenuClose();
  };

  const isActivePath = (path) => location.pathname === path;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'white',
        color: 'text.primary',
        borderBottom: '1px solid #eee',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            minHeight: { xs: 72, md: 100 }, // taller header for large logo
            px: { xs: 2, md: 4 },
          }}
        >
          {/* ===== Logo Section ===== */}
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <Box
                component="img"
                src={
                  i18n.language === 'ar'
                    ? '/logos/NAM-1[1]-4[1]_page-0001.jpg'
                    : '/logos/NAM-1[1]-3[1]_page-0001.jpg'
                }
                alt="NAM Meat Shop Logo"
                sx={{
                  height: { xs: 70, md: 90 }, // increased size ✅
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </Box>
          </Link>

          {/* ===== Navigation ===== */}
          {isMobile ? (
            <>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton onClick={handleLangMenuOpen} color="primary">
                  <LanguageIcon sx={{ fontSize: 28 }} />
                </IconButton>
                <IconButton onClick={handleMobileMenuOpen} color="primary">
                  <MenuIcon sx={{ fontSize: 30 }} />
                </IconButton>
              </Box>

              {/* Mobile Menu */}
              <Menu
                anchorEl={mobileMenuAnchor}
                open={Boolean(mobileMenuAnchor)}
                onClose={handleMobileMenuClose}
              >
                {navItems.map((item) => (
                  <MenuItem
                    key={item.path}
                    component={Link}
                    to={item.path}
                    onClick={handleMobileMenuClose}
                    sx={{
                      color: isActivePath(item.path)
                        ? 'primary.main'
                        : 'text.primary',
                      fontWeight: isActivePath(item.path) ? 600 : 400,
                    }}
                  >
                    {item.label}
                  </MenuItem>
                ))}
              </Menu>
            </>
          ) : (
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                alignItems: 'center',
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  sx={{
                    color: isActivePath(item.path)
                      ? 'primary.main'
                      : 'text.primary',
                    fontWeight: isActivePath(item.path) ? 600 : 500,
                    fontSize: '1rem',
                    textTransform: 'none',
                    '&:hover': {
                      color: 'primary.main',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}

              <IconButton onClick={handleLangMenuOpen} color="primary">
                <LanguageIcon sx={{ fontSize: 28 }} />
              </IconButton>
            </Box>
          )}

          {/* ===== Language Menu ===== */}
          <Menu
            anchorEl={langMenuAnchor}
            open={Boolean(langMenuAnchor)}
            onClose={handleLangMenuClose}
          >
            <MenuItem onClick={() => changeLanguage('en')}>English</MenuItem>
            <MenuItem onClick={() => changeLanguage('ar')}>العربية</MenuItem>
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
