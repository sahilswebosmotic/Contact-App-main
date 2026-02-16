import {
    Button,
    Box,
    Paper,
    TextField,
    IconButton,
    Avatar,
} from "@mui/material";

const AddContact = ({
    formData,
    errors,
    previewUrl,
    fileInputRef,
    onChange,
    onFileChange,
    onRemoveImage,
    onSubmit,
    isEditMode,
    onCancelEdit,
}) => {

    
    return (
        <Box sx={{ display: "flex", justifyContent: "center", px: { xs: 1.5, sm: 2 }, pb: { xs: 3.5, sm: 6 } }}>
            <Box sx={{ width: "100%", maxWidth: { xs: 620, md: 500 }, p: { xs: 0, sm: 1.2, md: 1.6 } }}>
                <Paper sx={{ p: { xs: 2, sm: 2.5, md: 3 }, borderRadius: { xs: 2, sm: 2.5 } }}>
                    <Box
                        component="form"
                        noValidate
                        onSubmit={onSubmit}
                        sx={{ display: "flex", flexDirection: "column", gap: { xs: 1.4, sm: 1.6 } }}
                    >
                        <IconButton component="label" sx={{ alignSelf: "center", p: 0.5 }}>
                            <Avatar
                                src={previewUrl}
                                sx={{
                                    width: { xs: 78, sm: 84 },
                                    height: { xs: 78, sm: 84 },
                                    border: 2,
                                    borderColor: "primary.light",
                                }}

                            />
                            <input
                                hidden
                                type="file"
                                accept="image/*"
                                error = {!! errors.profilImage}
                                helperText= {errors.profilImage}
                                onChange={onFileChange}
                                ref={fileInputRef}
                            />
                        </IconButton>

                        {previewUrl && (
                            <Button variant="outlined" color="inherit" onClick={onRemoveImage}>
                                Remove Image
                            </Button>
                        )}

                        <TextField
                            label="Name"
                            name="name"
                            value={formData.name}
                            onChange={onChange}
                            error={!!errors.name}
                            helperText={errors.name}
                            fullWidth
                            size="small"
                        />

                        <TextField
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={onChange}
                            error={!!errors.email}
                            helperText={errors.email}
                            fullWidth
                            size="small"
                        />

                        <TextField
                            label="Phone Number"
                            name="phonenumber"
                            type="tel"
                            value={formData.phonenumber}
                            onChange={onChange}
                            error={!!errors.phonenumber}
                            helperText={errors.phonenumber}
                            fullWidth
                            size="small"
                        />

                        <Button variant="contained" color="primary" onClick={onSubmit} fullWidth>
                            {isEditMode ? "Update Contact" : "Add Contact"}
                        </Button>

                        {isEditMode && (
                            <Button
                                variant="contained"
                                color="inherit"
                                onClick={onCancelEdit}
                            >
                                Cancel
                            </Button>
                        )}
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
};

export default AddContact;





