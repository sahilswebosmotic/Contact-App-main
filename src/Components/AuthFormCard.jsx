import { Box, Paper, Typography } from "@mui/material";

const AuthFormCard = ({ title, subtitle, children }) => {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: { xs: 1.5, sm: 2.5 },
                py: { xs: 2, sm: 3 },
            }}
        >
            <Paper
                elevation={24}
                sx={{
                    width: "100%",
                    maxWidth: { xs: 520, sm: 460 },
                    borderRadius: { xs: 2.5, sm: 3 },
                }}
            >
                <Box
                    sx={{
                        p: { xs: 2.2, sm: 3, md: 4 },
                        display: "flex",
                        flexDirection: "column",
                        gap: { xs: 1.8, sm: 2.2 },
                    }}
                >
                    <Typography
                        variant="h4"
                        textAlign="center"
                        gutterBottom
                        sx={{ fontSize: { xs: "1.7rem", sm: "2.125rem" } }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        variant="body2"
                        textAlign="center"
                        color="text.secondary"
                        sx={{ mb: 1, px: { xs: 0.4, sm: 0 } }}
                    >
                        {subtitle}
                    </Typography>
                    {children}
                </Box>
            </Paper>
        </Box>
    );
};

export default AuthFormCard;
