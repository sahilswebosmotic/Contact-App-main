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
import { useCSVDownloader } from 'react-papaparse';
import AddContact from "../Components/AddContact";
import TableContact from "../Components/TableContact";
import ImportContact from "../Components/ImportContact";
// import CSVReader from "../Components/CSVReader";    

function Dashboard() {

    const navigate = useNavigate();
    const { CSVDownloader, Type } = useCSVDownloader();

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
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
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
        };
        reader.readAsDataURL(file);
        setPreviewUrl(fileUrl);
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

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!currentUser) {
            navigate("/login");
            return;
        }

        const updatedUsers = users.map((u) => {
            if (u.User_id === currentUser.User_id) {
                const existingContacts = Array.isArray(u.Contacts) ? u.Contacts : [];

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
                            Contact_id: Date.now(),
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

    //     const IMAGE_CHUNK_SIZE = 3000;

    //     const splitImageIntoChunks = (imageValue) => {
    //         const imageText = typeof imageValue === "string" ? imageValue : "";
    //         if (!imageText) return {};

    //         const chunks = {};
    //         let partNum = 1;

    //         for (let index = 0; index < imageText.length; index += IMAGE_CHUNK_SIZE) {
    //             chunks[`ProfileImagePart${partNum}`] = imageText.slice(index, index + IMAGE_CHUNK_SIZE);
    //             partNum += 1;
    //         }

    //         return chunks;
    //     };

    // // export the excel file using the xlsx
    //     const handleExportExcel = () => {
    //         const contacts = userData || [];

    //         if (contacts.length === 0) {
    //             alert("No contacts to export Please Add the contacts before exporting.");
    //             return;
    //         }

    //         const rows = contacts.map((contact, index) => ({
    //             "S.No": index + 1,
    //             Name: contact.name || "",
    //             Email: contact.email || "",
    //             "Phone Number": contact.phonenumber || "",
    //             ...splitImageIntoChunks(contact.profilImage),
    //         }));

    //         const worksheet = utils.json_to_sheet(rows);
    //         const workbook = utils.book_new();

    //         utils.book_append_sheet(workbook, worksheet, "Contacts");

    //         const date = new Date().toISOString().slice(0, 10);
    //         writeFile(workbook, `contacts-${date}.xlsx`);
    //     };


    //     const getProfileImageFromRow = (row) => {
    //     const keyEntries = Object.keys(row).map((key) => ({
    //         originalKey: key,
    //         normalizedKey: String(key).toLowerCase().replace(/[^a-z0-9]/g, ""),
    //     }));

    //     const chunkKeys = keyEntries
    //         .filter((entry) => /^profileimagepart\d+$/.test(entry.normalizedKey))
    //         .sort((first, second) => {
    //             const firstPart = Number(first.normalizedKey.replace("profileimagepart", ""));
    //             const secondPart = Number(second.normalizedKey.replace("profileimagepart", ""));
    //             return firstPart - secondPart;
    //         });

    //     if (chunkKeys.length > 0) {
    //         return chunkKeys
    //             .map((entry) => String(row[entry.originalKey] || ""))
    //             .join("")
    //             .trim();
    //     }

    //     return getCellValue(row, ["profileimage", "image", "avatar"]);
    // };

    // const getCellValue = (row, aliases) => {
    //     const keyMap = Object.keys(row).reduce((accumulator, key) => {
    //         const normalizedKey = String(key).toLowerCase().replace(/[^a-z0-9]/g, "");
    //         accumulator[normalizedKey] = row[key];
    //         return accumulator;
    //     }, {});

    //     for (const alias of aliases) {
    //         const normalizedAlias = alias.toLowerCase().replace(/[^a-z0-9]/g, "");
    //         if (keyMap[normalizedAlias] !== undefined && keyMap[normalizedAlias] !== null) {
    //             return String(keyMap[normalizedAlias]).trim();
    //         }
    //     }

    //     return "";
    // };

    // const handleImportExcel = async (file) => {
    //     if (!file) return;

    //     try {
    //         const buffer = await file.arrayBuffer();
    //         const workbook = read(buffer, { type: "array" });
    //         const firstSheet = workbook.SheetNames[0];

    //         if (!firstSheet) {
    //             alert("No sheet found in the selected file.");
    //             return;
    //         }

    //         const worksheet = workbook.Sheets[firstSheet];
    //         const rows = utils.sheet_to_json(worksheet, { defval: "" });

    //         if (!rows.length) {
    //             alert("Excel file is empty.");
    //             return;
    //         }

    //         const parsedContacts = rows
    //             .map((row, index) => ({
    //                 Contact_id: Date.now() + index,
    //                 name: getCellValue(row, ["name", "fullname", "contactname"]),
    //                 email: getCellValue(row, ["email", "emailaddress"]),
    //                 phonenumber: getCellValue(row, ["phone", "phonenumber", "mobile", "number"]),
    //                 profilImage: getProfileImageFromRow(row),
    //             }))
    //             .filter((contact) => contact.name || contact.email || contact.phonenumber);

    //         if (!parsedContacts.length) {
    //             alert("No valid contact rows found. Use headers like Name, Email, Phone Number.");
    //             return;
    //         }

    //         const users = JSON.parse(localStorage.getItem("users")) || [];
    //         const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    //         if (!currentUser) {
    //             navigate("/login");
    //             return;
    //         }

    //         const updatedUsers = users.map((user) => {
    //             if (user.User_id !== currentUser.User_id) return user;

    //             const existingContacts = Array.isArray(user.Contacts) ? user.Contacts : [];
    //             return {
    //                 ...user,
    //                 Contacts: [...existingContacts, ...parsedContacts],
    //             };
    //         });

    //         const updatedCurrentUser = updatedUsers.find(
    //             (user) => user.User_id === currentUser.User_id,
    //         );

    //         localStorage.setItem("users", JSON.stringify(updatedUsers));
    //         localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));
    //         setUserData(updatedCurrentUser?.Contacts || []);
    //         handleImportClose();

    //         alert(`${parsedContacts.length} contact(s) imported successfully.`);
    //     } catch {
    //         alert("Unable to import this file. Please upload a valid Excel file (.xlsx or .xls).");
    //     }
    // };




    // const handleImportExcel = async (file) => {
        
    // }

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
                        <Button
                            color="primary"
                            variant="outlined"
                            // onClick={handleExportExcel}
                            fullWidth
                        >
                            {/* Export Excel */}
                            <CSVDownloader
                                type={Type.Button}
                                filename={'Contacts_20206'}
                                bom={true}
                                config={{
                                    delimiter: ';',
                                }}
                                data={userData}
                            >Download
                            </CSVDownloader>
                        </Button>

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
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2} alignItems={{ xs: "flex-start", sm: "center" }}>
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
                                label={`Total contacts: ${Array.isArray(userData) ? userData.length : 0}`}
                            />
                        </Stack>

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2}>
                            <Button onClick={handleAddContactClick} variant="contained" color="primary" fullWidth>
                                Add Contact
                            </Button>

                            <Button onClick={() => navigate("/dashboard/contact-list")} variant="outlined" color="primary" fullWidth>
                                View Contact List
                            </Button>
                        </Stack>
                    </Stack>
                </Paper>
            </Box>

            <Outlet
                context={{
                    formData,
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
                }}
            />

            <ImportContact
                open={importOpen}
                onClose={handleImportClose}
            // onImportFile={handleImportExcel}
            />
            {/* <CSVReader /> */}


        </Box>
    );
}

export function DashboardAddContactRoute() {
    const {
        formData,
        previewUrl,
        fileInputRef,
        onChange,
        onFileChange,
        onRemoveImage,
        onSubmit,
        isEditMode,
    } = useOutletContext();

    return (
        <AddContact
            formData={formData}
            previewUrl={previewUrl}
            fileInputRef={fileInputRef}
            onChange={onChange}
            onFileChange={onFileChange}
            onRemoveImage={onRemoveImage}
            onSubmit={onSubmit}
            isEditMode={isEditMode}
        />
    );
}

export function DashboardContactListRoute() {
    const { userData, onDeleteContact, onEditContact } = useOutletContext();

    return <TableContact userData={userData} onDeleteContact={onDeleteContact} onEditContact={onEditContact} />;
}

export default Dashboard;
