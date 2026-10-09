import { useRef, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardHeader,
  CardContent,
  TextField,
  Button,
  Link,
  Alert,
} from "@mui/material";
import { Mail, LinkedIn, LocationOn, Send } from "@mui/icons-material";
import { profile } from "../../data/profile";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = ({ name, email, title, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Please enter a valid email address.";
  if (!title.trim()) errors.title = "Please enter a title.";
  if (!message.trim()) errors.message = "Please enter a message.";
  return errors;
};

export function ContactSection() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});

  const contactInfo = [
    {
      icon: <Mail color="primary" />,
      title: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: <LinkedIn color="primary" />,
      title: "LinkedIn",
      value: "Łukasz Piasecki",
      href: profile.linkedin,
    },
    {
      icon: <LocationOn color="primary" />,
      title: "Location",
      value: profile.location,
      href: null,
    },
  ];

  const handleSendEmail = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    const values = Object.fromEntries(new FormData(form));
    // Honeypot: real users never fill this hidden field, bots usually do.
    if (values.website) {
      form.reset();
      setStatus("sent");
      return;
    }
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm("service_a8o1lbs", "template_sijpyek", form, {
        publicKey: "nRagWkW5Cw17IUA37",
      });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Box
      component="section"
      id="contact"
      sx={{ px: 3, py: 8, maxWidth: 1200, mx: "auto" }}
    >
      <Box textAlign="center" mb={8}>
        <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
          Contact
        </Typography>
        <Typography variant="h6" component="p" color="text.secondary" maxWidth={700} mx="auto">
          Have a project in mind or want to discuss collaboration? Get in touch.
        </Typography>
      </Box>

      <Grid container spacing={6} justifyContent="space-between" alignItems="flex-start">
        <Grid size={{ xs: 12, lg: 5 }}>
          <Typography variant="h5" fontWeight="600" mb={4}>
            Contact Information
          </Typography>
          <Box display="flex" flexDirection="column" gap={3} mb={4}>
            {contactInfo.map(({ icon, title, value, href }) => (
              <Box key={title} display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: "action.hover",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {icon}
                </Box>
                <Box>
                  <Typography fontWeight={500}>{title}</Typography>
                  {href ? (
                    <Link
                      href={href}
                      underline="hover"
                      color="text.secondary"
                      sx={{ "&:hover": { color: "primary.main" } }}
                    >
                      {value}
                    </Link>
                  ) : (
                    <Typography color="text.secondary">{value}</Typography>
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        </Grid>

        <Grid size={{ xs: 12, lg: 7 }}>
          {status === "sent" ? (
            <Box textAlign="center" py={4}>
              <Typography variant="h6" color="success.main" fontWeight="bold">
                Message sent successfully!
              </Typography>
              <Typography variant="body1" color="text.secondary" mt={1}>
                Thank you for reaching out! I will get back to you as soon as possible.
              </Typography>
            </Box>
          ) : (
            <Card>
              <CardHeader
                title={
                  <Typography variant="h6" component="h3" fontWeight="bold">
                    Send a Message
                  </Typography>
                }
              />
              <CardContent>
                <Box
                  component="form"
                  noValidate
                  autoComplete="off"
                  sx={{ display: "flex", flexDirection: "column", gap: 3 }}
                  ref={formRef}
                  onSubmit={handleSendEmail}
                >
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", opacity: 0 }}
                  />
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        required
                        label="Name"
                        name="name"
                        error={Boolean(errors.name)}
                        helperText={errors.name}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        required
                        label="Email"
                        name="email"
                        type="email"
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                      />
                    </Grid>
                  </Grid>

                  <TextField
                    fullWidth
                    required
                    label="Title"
                    name="title"
                    error={Boolean(errors.title)}
                    helperText={errors.title}
                  />

                  <TextField
                    fullWidth
                    required
                    label="Message"
                    name="message"
                    multiline
                    rows={5}
                    error={Boolean(errors.message)}
                    helperText={errors.message}
                  />

                  {status === "error" && (
                    <Alert severity="error">
                      Something went wrong. Please try again or write to {profile.email}.
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    startIcon={<Send />}
                    disabled={status === "sending"}
                    fullWidth
                  >
                    {status === "sending" ? "Sending..." : "Send"}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
