import { useEffect, useRef, useState } from "react";
import { Outlet, useNavigate, useOutletContext } from "react-router-dom";
import {
    Button,
    Typography,
    Box,
    Paper,
    AppBar,
    Toolbar,
    Stack,
    Chip,
} from "@mui/material";
// import { read, utils, writeFile } from "xlsx";
import { useCSVDownloader } from "react-papaparse";
import AddContact from "../Components/AddContact";
import TableContact from "../Components/TableContact";
import ImportContact from "../Components/ImportContact";
import { v4 as uuidv4 } from 'uuid';


function Dashboard() {
    const navigate = useNavigate();
    const { CSVDownloader, Type } = useCSVDownloader();
    const [errors, setErrors] = useState({});   
    const [userName, setUserName] = useState("");
    const [userData, setUserData] = useState([]);
    const [editingContactId, setEditingContactId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phonenumber: "",
        profilImage: "",
    });

    const fileInputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState("");

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("currentUser"));

        if (!user) {
            navigate("/login");
            return;
        } else {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUserName(user.name || "User"); 
            setUserData(user.Contacts || []);
        }
    }, [navigate]);

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        navigate("/login");
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: "",
            });
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const fileUrl = URL.createObjectURL(file);

        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData((prev) => ({
                ...prev,
                profilImage: reader.result,
            }));
            setPreviewUrl(fileUrl);
        };
        reader.readAsDataURL(file);
    };

    const handleRemoveImage = () => {
        setPreviewUrl("");

        setFormData((prev) => ({
            ...prev,
            profilImage: "",
        }));

        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const resetFormState = () => {
        setFormData({
            name: "",
            email: "",
            phonenumber: "",
            profilImage: "",
        });
        setPreviewUrl("");
        setEditingContactId(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleAddContactClick = () => {
        resetFormState();
        navigate("/dashboard/add-contact");
    };

    const validateForm = () => {
        const newErrors = {};

        if (!previewUrl) {
            newErrors.profilImage = "Profile image is required";
        }

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        // Phone number validation
        if (!formData.phonenumber) {
            newErrors.phonenumber = "phonenumber is required";
        } else if (formData.phonenumber.length != 10) {
            newErrors.phonenumber = "Phone number must contain 10 digits";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleEditContact = (contact) => {
        setEditingContactId(contact.Contact_id);
        setFormData({
            name: contact.name || "",
            email: contact.email || "",
            phonenumber: contact.phonenumber || "",
            profilImage: contact.profilImage || "",
        });
        setPreviewUrl(contact.profilImage || "");
        if (fileInputRef.current) fileInputRef.current.value = "";
        navigate("/dashboard/add-contact");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!currentUser) {
            navigate("/login");
            return;
        }

        const updatedUsers = users.map((u) => {
            if (u.User_id === currentUser.User_id) {
                const existingContacts = u.Contacts;

                if (editingContactId !== null) {
                    return {
                        ...u,
                        Contacts: existingContacts.map((contact) =>
                            contact.Contact_id === editingContactId
                                ? {
                                    ...contact,
                                    ...formData,
                                    Contact_id: contact.Contact_id,
                                }
                                : contact,
                        ),
                    };
                }
                return {
                    ...u,
                    Contacts: [
                        ...existingContacts,
                        {
                            ...formData,
                            Contact_id: uuidv4(),
                        },
                    ],
                };
            }
            return u;
        });

        const updatedCurrentUser = updatedUsers.find(
            (u) => u.User_id === currentUser.User_id,
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));

        setUserData(updatedCurrentUser.Contacts);

        const wasEditing = editingContactId !== null;
        resetFormState();

        if (wasEditing) {
            navigate("/dashboard/contact-list");
        }
    };

    const handleCancelEdit = () => {
        resetFormState();
        navigate("/dashboard/contact-list");
    };

    const handleDeleteContact = (contactId) => {
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!currentUser) {
            navigate("/login");
            return;
        }

        const updatedUsers = users.map((u) => {
            if (u.User_id === currentUser.User_id) {
                return {
                    ...u,
                    Contacts: u.Contacts.filter(
                        (contact) => contact.Contact_id !== contactId,
                    ),
                };
            }
            return u;
        });

        const updatedCurrentUser = updatedUsers.find(
            (u) => u.User_id === currentUser.User_id,
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));

        setUserData(updatedCurrentUser.Contacts);

        if (editingContactId === contactId) {
            resetFormState();
        }
    };

    const [importOpen, setImportOpen] = useState(false);
    const handleImportOpen = () => setImportOpen(true);
    const handleImportClose = () => setImportOpen(false);

    const handleImportContacts = (rows) => {
        if (!rows?.length) return;

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!currentUser) {
            navigate("/login");
            return;
        }

        const normalized = rows
            .slice(1)
            .filter((row) => row.length >= 3)
            .map((row) => ({
                name: row[0] || "",
                email: row[1] || "",
                phonenumber: row[2] || "",
                profilImage: row[3] || "",
                Contact_id: uuidv4(),
            }));

        const updatedUsers = users.map((u) => {
            if (u.User_id !== currentUser.User_id) return u;

            const contacts = Array.isArray(u.Contacts) ? u.Contacts : [];

            return {
                ...u,
                Contacts: [...contacts, ...normalized],
            };
        });

        const updatedCurrentUser = updatedUsers.find(
            (u) => u.User_id === currentUser.User_id,
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));
        localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));

        setUserData(updatedCurrentUser.Contacts);
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "grey.100" }}>
            <AppBar
                position="sticky"
                color="transparent"
                elevation={0}
                sx={{
                    borderBottom: 1,
                    borderColor: "divider",
                    backdropFilter: "blur(8px)",
                    bgcolor: "rgba(248, 250, 252, 0.9)",
                }}
            >
                <Toolbar
                    sx={{
                        px: { xs: 1.5, sm: 2, md: 8 },
                        py: 1,
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "center" },
                        gap: 1.2,
                        flexWrap: "wrap",
                    }}
                >
                    <Box sx={{ pr: { xs: 1, sm: 0 } }}>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 700,
                                color: "primary.dark",
                                fontSize: { xs: "1.6rem", sm: "2.125rem" },
                            }}
                        >
                            Contact App
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            A calm space to manage your network
                        </Typography>
                    </Box>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1.2}
                        sx={{ width: { xs: "100%", sm: "auto" } }}
                    >
                        <CSVDownloader
                            type={Type.Button}
                            filename={"Contacts_2026"}
                            bom={true}
                            config={{
                                delimiter: ";",
                            }}
                            data={userData}
                            style={{
                                backgroundColor: "#1976d2",
                                color: "white",
                                padding: "10px 15px",
                                borderRadius: 5,
                                fontSize: 18,
                                width: "100%",
                            }}
                        >
                            Export Excel
                        </CSVDownloader>

                        <Button
                            color="primary"
                            variant="contained"
                            onClick={handleImportOpen}
                            fullWidth
                        >
                            Import Excel
                        </Button>

                        <Button
                            color="error"
                            variant="contained"
                            onClick={handleLogout}
                            fullWidth
                        >
                            Logout
                        </Button>
                    </Stack>
                </Toolbar>
            </AppBar>

            <Box sx={{ px: { xs: 1.5, sm: 2, md: 10 }, py: { xs: 2.5, sm: 4 } }}>
                <Paper
                    elevation={1}
                    sx={{
                        borderRadius: 4,
                        p: { xs: 2.5, md: 3 },
                        border: 1,
                        borderColor: "divider",
                        bgcolor: "background.paper",
                    }}
                >
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                        alignItems={{ xs: "flex-start", md: "center" }}
                        justifyContent="space-between"
                    >
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={1.2}
                            alignItems={{ xs: "flex-start", sm: "center" }}
                        >
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 600,
                                    color: "primary.dark",
                                    fontSize: { xs: "1.05rem", sm: "1.25rem" },
                                }}
                            >
                                Contacts Dashboard
                            </Typography>
                            <Chip
                                color="info"
                                variant="outlined"
                                label={`Total contacts: ${userData.length}`}
                            />
                        </Stack>

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2}>
                            <Button
                                onClick={handleAddContactClick}
                                variant="contained"
                                color="primary"
                                fullWidth
                            >
                                Add Contact
                            </Button>

                            <Button
                                onClick={() => navigate("/dashboard/contact-list")}
                                variant="outlined"
                                color="primary"
                                fullWidth
                            >
                                View Contact List
                            </Button>
                        </Stack>
                    </Stack>
                </Paper>
                <Box sx={{ px: 3, pt: 3 ,display: "flex", justifyContent: "center" ,alignItems: "center"}}>
                <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}    >
                    <Typography variant="h5" fontWeight={600}>
                        Hello, {userName} 👋
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Welcome back. Manage your contacts efficiently.
                    </Typography>
                </Paper>
            </Box>
            </Box>



            <Outlet
                context={{
                    formData,
                    validateForm,
                    errors,
                    previewUrl,
                    fileInputRef,
                    onChange: handleChange,
                    onFileChange: handleFileChange,
                    onRemoveImage: handleRemoveImage,
                    onSubmit: handleSubmit,
                    isEditMode: editingContactId !== null,
                    userData,
                    onDeleteContact: handleDeleteContact,
                    onEditContact: handleEditContact,
                    onCancelEdit: handleCancelEdit,
                }}
            />

            <ImportContact
                open={importOpen}
                onClose={handleImportClose}
                onImport={handleImportContacts}
            />
        </Box>
    );
}

export function DashboardAddContactRoute() {
    // useputletcontext is the context for the outlet to passs the prop drilling and communicate to child
    const ctx = useOutletContext();
    return <AddContact {...ctx} />;
}

export function DashboardContactListRoute() {
    const { userData, onDeleteContact, onEditContact } = useOutletContext();

    return (
        <TableContact
            userData={userData}
            onDeleteContact={onDeleteContact}
            onEditContact={onEditContact}
        />
    );
}

export default Dashboard;
