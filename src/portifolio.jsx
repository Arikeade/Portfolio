import React from "react";
import profileImage from "./img/profile.jpg";
import { Container, Box, Typography, Avatar, Button, Card, CardContent, Grid, Link, Chip, createTheme, ThemeProvider } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import pdf from "./document/resume.pdf";

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // a vibrant blue
    },
    secondary: {
      main: '#9c27b0', // a rich purple accent
    },
    background: {
      default: '#f3f6f9',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'Inter, Roboto, sans-serif',
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
});

export default function Portfolio() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh', py: 6 }}>
        <Container maxWidth="md">
          <Box display="flex" alignItems="center" gap={3} mb={4}>
            <Avatar
              alt="Seun Adegoke"
              src={profileImage}
              sx={{ width: 96, height: 96, boxShadow: 4, border: '3px solid', borderColor: 'secondary.main' }}
            />
            <Box>
              <Typography variant="h5">Oluwaseun Adegoke</Typography>
              <Typography variant="body2" color="text.secondary">
                Azure Technical Support Engineer • Frontend Developer • Customer Experience Specialist
              </Typography>
              <Box mt={1} display="flex" gap={2}>
                <Link href="https://github.com/Arikeade" target="_blank" rel="noreferrer" underline="hover" color="primary.main">GitHub</Link>
                <Link href="https://www.linkedin.com/in/oluwaseun-adegoke-arikeade" target="_blank" rel="noreferrer" underline="hover" color="primary.main">LinkedIn</Link>
                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  startIcon={<DownloadIcon />}
                  href={pdf}
                  download={pdf}
                  target="_blank"
                >Download CV</Button>
              </Box>
            </Box>
          </Box>

          {/* About */}
          <Card sx={{ mb: 4, borderLeft: 5, borderColor: 'secondary.main' }}>
            <CardContent>
              <Typography variant="h6" color="primary">About</Typography>
              <Typography variant="body1" mt={2} color="text.primary">
                Cloud support engineer and frontend developer with strong customer service background.
                I specialize in troubleshooting Azure services, building responsive web interfaces,
                and delivering clear technical documentation and support that improves customer experience and system reliability.
              </Typography>
              <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
                {['Azure','React','HTML & CSS','Customer Success','API Troubleshooting'].map(skill => (
                  <Chip key={skill} label={skill} color="secondary" variant="outlined" />
                ))}
              </Box>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card sx={{ mb: 4, background: 'linear-gradient(180deg, #ffffff 0%, #f5f7fa 100%)' }}>
            <CardContent>
              <Typography variant="h6" color="primary">Experience</Typography>

              <Box mt={2}>
                <Typography variant="subtitle1" fontWeight="medium" color="secondary.main">Azure Technical Support Engineer II — Tek-Experts (Microsoft)</Typography>
                <Typography variant="body2" color="text.secondary">May 2024 — Present</Typography>
                <ul>
                  <li>Resolved majority of Azure API Management and Cloud Service cases, improving client satisfaction.</li>
                  <li>Created troubleshooting docs and collaborated with engineering teams to reduce resolution time.</li>
                  <li>Implemented best practices for API configuration and cloud deployments.</li>
                </ul>
              </Box>

              <Box mt={2}>
                <Typography variant="subtitle1" fontWeight="medium" color="secondary.main">Customer Service Manager — SystemSpecs</Typography>
                <Typography variant="body2" color="text.secondary">May 2023 — Apr 2024</Typography>
                <ul>
                  <li>Managed customer support channels and maintained CRM records to improve service quality.</li>
                </ul>
              </Box>

              <Box mt={2}>
                <Typography variant="subtitle1" fontWeight="medium" color="secondary.main">Frontend Developer — Afrimash Company Limited</Typography>
                <Typography variant="body2" color="text.secondary">Aug 2022 — Apr 2023</Typography>
                <ul>
                  <li>Built responsive web interfaces using React,typescript ensuring cross-device compatibility.</li>
                  <li>Worked closely with designers and backend engineers to ship features and improve UX.</li>
                </ul>
              </Box>

              <Box mt={2}>
                <Typography variant="subtitle1" fontWeight="medium" color="secondary.main">Other Roles</Typography>
                <Typography variant="body2" color="text.secondary">Telesales & Customer Retention (Multichoice, Unateus)</Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Projects */}
          <Card sx={{ mb: 4, borderTop: 5, borderColor: 'primary.main' }}>
            <CardContent>
              <Typography variant="h6" color="primary">Projects & Highlights</Typography>
              <Grid container spacing={2} mt={1}>
                <Grid item xs={12} sm={6}>
                  <Box p={2} borderRadius={2} bgcolor="#f9f5ff">
                    <Typography fontWeight="medium" color="secondary.main">Women in Tech — Capstone (Frontend)</Typography>
                    <Typography variant="body2" mt={1}>Contributed frontend components and collaborated across disciplines to deliver the capstone product.</Typography>
                    <Link href="https://github.com/Arikeade" target="_blank" rel="noreferrer" underline="hover" color="primary.main">View code on GitHub</Link>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box p={2} borderRadius={2} bgcolor="#e3f2fd">
                    <Typography fontWeight="medium" color="secondary.main">Afrimash — Marketplace Frontend Improvements</Typography>
                    <Typography variant="body2" mt={1}>Improved accessibility and responsiveness across screens, and optimized performance.</Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card sx={{ mb: 4, borderLeft: 5, borderColor: 'primary.main' }}>
            <CardContent>
              <Typography variant="h6" color="primary">Skills</Typography>
              <Grid container spacing={3} mt={1}>
                <Grid item xs={12} sm={6}>
                  <Typography fontWeight="medium" color="secondary.main">Technical</Typography>
                  <ul>
                    <li>React, JavaScript, HTML, CSS, SQL</li>
                    <li>Azure services & troubleshooting</li>
                    <li>API Management & Cloud Resource Management</li>
                    <li>Git & GitHub</li>
                  </ul>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography fontWeight="medium" color="secondary.main">Professional</Typography>
                  <ul>
                    <li>Customer support & retention</li>
                    <li>Technical documentation</li>
                    <li>Team collaboration & coaching</li>
                    <li>Time & project management</li>
                  </ul>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card sx={{ background: 'linear-gradient(135deg, #e3f2fd 0%, #ede7f6 100%)' }}>
            <CardContent>
              <Typography variant="h6" color="primary">Contact</Typography>
              <Typography variant="body1" mt={1}>I'd love to hear from you — for opportunities, consulting, or collaborations.</Typography>
              <Box mt={2} display="flex" gap={2} flexWrap="wrap">
                <Button variant="contained" color="secondary" href="mailto:arikeadeoluwaseun@gmail.com">Email</Button>
                <Button variant="outlined" color="primary" href="https://github.com/Arikeade" target="_blank">GitHub</Button>
                <Button variant="outlined" color="primary" href="https://www.linkedin.com/in/oluwaseun-adegoke-arikeade" target="_blank">LinkedIn</Button>
              </Box>
            </CardContent>
          </Card>

          <Box textAlign="center" mt={5} color="text.secondary" fontSize="0.875rem">
            © {new Date().getFullYear()} Oluwaseun Adegoke — Built with care.
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
