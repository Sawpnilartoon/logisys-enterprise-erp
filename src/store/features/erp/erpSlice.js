import { createSlice } from "@reduxjs/toolkit";

const getInitialState = () => {
  const savedData = localStorage.getItem("erpData");
  if (savedData) {
    return JSON.parse(savedData);
  }
  return {
    inquiries: [
      {
        id: "INQ-7821",
        date: "2024-03-15",
        customerName: "Global Tech Solutions",
        fromLoc: "Mumbai",
        toLoc: "Bangalore",
        vehicleType: "Truck",
        materialType: "Servers & Tech Hubs",
        weight: "1200kg",
        notes: "Handle with extreme care, fragile tech.",
        status: "Approved",
      },
      {
        id: "INQ-4452",
        date: "2024-03-16",
        customerName: "Evergreen Agri Exports",
        fromLoc: "Nashik",
        toLoc: "Dubai Port",
        vehicleType: "Container",
        materialType: "Fresh Produce",
        weight: "5000kg",
        notes: "Temperature controlled container required.",
        status: "Quoted",
      },
      {
        id: "INQ-9910",
        date: "2024-03-17",
        customerName: "Swift E-Commerce Ltd",
        fromLoc: "Delhi",
        toLoc: "Kolkata",
        vehicleType: "Van",
        materialType: "Mixed Parcels",
        weight: "450kg",
        notes: "Urgent delivery needed within 48 hours.",
        status: "Pending",
      },
      {
        id: "INQ-3281",
        date: "2024-03-18",
        customerName: "Blue Diamond Mining",
        fromLoc: "Raipur",
        toLoc: "Vizag Port",
        vehicleType: "Truck",
        materialType: "Iron Ore Samples",
        weight: "2500kg",
        notes: "Industrial grade packaging provided.",
        status: "Approved",
      },
      {
        id: "INQ-1120",
        date: "2024-03-19",
        customerName: "Urban Fashion Hub",
        fromLoc: "Surat",
        toLoc: "Ahmedabad",
        vehicleType: "Van",
        materialType: "Garments",
        weight: "300kg",
        notes: "Folded box packing.",
        status: "Pending",
      },
      {
        id: "INQ-5567",
        date: "2024-03-20",
        customerName: "Mega Build Construction",
        fromLoc: "Pune",
        toLoc: "Hyderabad",
        vehicleType: "Truck",
        materialType: "Steel Rods",
        weight: "8000kg",
        notes: "Open flatbed truck required.",
        status: "Quoted",
      },
      {
        id: "INQ-6678",
        date: "2024-03-21",
        customerName: "Pure Water Systems",
        fromLoc: "Chennai",
        toLoc: "Madurai",
        vehicleType: "Truck",
        materialType: "Water Filtration Units",
        weight: "1500kg",
        notes: "Vertical stacking only.",
        status: "Pending",
      },
      {
        id: "INQ-2234",
        date: "2024-03-22",
        customerName: "Pharma Care India",
        fromLoc: "Hyderabad",
        toLoc: "Goa",
        vehicleType: "Van",
        materialType: "Medical Supplies",
        weight: "200kg",
        notes: "Cold chain logistics expected.",
        status: "Quoted",
      },
      {
        id: "INQ-8890",
        date: "2024-03-23",
        customerName: "Solar Bright Energy",
        fromLoc: "Indore",
        toLoc: "Jaipur",
        vehicleType: "Truck",
        materialType: "Solar Panels",
        weight: "3000kg",
        notes: "Secure fastening needed.",
        status: "Pending",
      },
      {
        id: "INQ-7744",
        date: "2024-03-24",
        customerName: "Auto Part Pro",
        fromLoc: "Gurgaon",
        toLoc: "Manesar",
        vehicleType: "Van",
        materialType: "Engine Components",
        weight: "800kg",
        notes: "Just-in-time delivery for factory.",
        status: "Approved",
      },
      {
        id: "INQ-1011",
        date: "2024-03-25",
        customerName: "Paper Mill Mart",
        fromLoc: "Vapi",
        toLoc: "Nagpur",
        vehicleType: "Truck",
        materialType: "Paper Rolls",
        weight: "4000kg",
        notes: "Dry weather protection essential.",
        status: "Pending",
      },
      {
        id: "INQ-2022",
        date: "2024-03-26",
        customerName: "Plastic Plus Co",
        fromLoc: "Silvassa",
        toLoc: "Bhopal",
        vehicleType: "Truck",
        materialType: "Raw Granules",
        weight: "2000kg",
        notes: "Heavy duty sacks.",
        status: "Quoted",
      },
      {
        id: "INQ-3033",
        date: "2024-03-27",
        customerName: "Furniture World",
        fromLoc: "Jodhpur",
        toLoc: "Delhi",
        vehicleType: "Truck",
        materialType: "Wooden Tables",
        weight: "1200kg",
        notes: "Wrapped in bubble wrap.",
        status: "Pending",
      },
      {
        id: "INQ-4044",
        date: "2024-03-28",
        customerName: "Coffee Bean Estates",
        fromLoc: "Coorg",
        toLoc: "Kochi",
        vehicleType: "Truck",
        materialType: "Roasted Beans",
        weight: "500kg",
        notes: "Aroma lock seal.",
        status: "Approved",
      },
      {
        id: "INQ-5055",
        date: "2024-03-29",
        customerName: "Modern Glass Works",
        fromLoc: "Firozabad",
        toLoc: "Lucknow",
        vehicleType: "Van",
        materialType: "Glassware",
        weight: "150kg",
        notes: "High risk of breakage.",
        status: "Pending",
      },
      {
        id: "INQ-6066",
        date: "2024-03-30",
        customerName: "Steel Strong Pvt",
        fromLoc: "Jamshedpur",
        toLoc: "Howrah",
        vehicleType: "Truck",
        materialType: "Iron Sheets",
        weight: "6000kg",
        notes: "Edge protection needed.",
        status: "Quoted",
      },
    ],
    vendors: [
      { id: "V-1", name: "Fast Track Cargo", email: "contact@fasttrack.com" },
      {
        id: "V-2",
        name: "Ocean Bridge Logistics",
        email: "info@oceanbridge.com",
      },
      {
        id: "V-3",
        name: "Sky National Trans",
        email: "support@skynational.com",
      },
      { id: "V-4", name: "Road Master Haulers", email: "admin@roadmaster.com" },
    ],
    quotes: [
      {
        id: "Q-101",
        inquiryId: "INQ-7821",
        vendorName: "Fast Track Cargo",
        quotedAmount: 45000,
        transitDays: 4,
        notes: "Direct route ensured.",
        status: "Approved",
      },
      {
        id: "Q-102",
        inquiryId: "INQ-4452",
        vendorName: "Ocean Bridge Logistics",
        quotedAmount: 85000,
        transitDays: 7,
        notes: "Cold chain specialized.",
        status: "Pending",
      },
      {
        id: "Q-103",
        inquiryId: "INQ-5567",
        vendorName: "Road Master Haulers",
        quotedAmount: 62000,
        transitDays: 5,
        notes: "Flatbed ready.",
        status: "Pending",
      },
      {
        id: "Q-104",
        inquiryId: "INQ-2234",
        vendorName: "Fast Track Cargo",
        quotedAmount: 12000,
        transitDays: 2,
        notes: "Priority medical handling.",
        status: "Pending",
      },
      {
        id: "Q-105",
        inquiryId: "INQ-2022",
        vendorName: "Sky National Trans",
        quotedAmount: 34000,
        transitDays: 6,
        notes: "High volume discount applied.",
        status: "Pending",
      },
      {
        id: "Q-106",
        inquiryId: "INQ-6066",
        vendorName: "Road Master Haulers",
        quotedAmount: 28000,
        transitDays: 3,
        notes: "Steel specialized.",
        status: "Pending",
      },
      {
        id: "Q-107",
        inquiryId: "INQ-7821",
        vendorName: "Sky National Trans",
        quotedAmount: 48000,
        transitDays: 3,
        notes: "High speed express.",
        status: "Rejected",
      },
    ],
    users: [
      {
        id: "U-1",
        name: "Swapnil Admin",
        email: "admin@logisys.com",
        username: "admin",
        password: "password",
        branch: "HQ",
        active: true,
        role: "Admin",
      },
      {
        id: "U-2",
        name: "Rahul Sharma",
        email: "rahul.m@test.com",
        username: "rahul",
        password: "password",
        branch: "Mumbai",
        active: false,
        role: "Manager",
      },
      {
        id: "U-3",
        name: "Anita Desai",
        email: "anita.o@test.com",
        username: "anita",
        password: "password",
        branch: "Delhi",
        active: true,
        role: "Operator",
      },
      {
        id: "U-4",
        name: "Vikram Malhotra",
        email: "vikram.m@test.com",
        username: "vikram",
        password: "password",
        branch: "Bangalore",
        active: true,
        role: "Manager",
      },
      {
        id: "U-5",
        name: "Priya Singh",
        email: "priya.v@test.com",
        username: "priya",
        password: "password",
        branch: "HQ",
        active: true,
        role: "Viewer",
      },
      {
        id: "U-6",
        name: "Suresh Gupta",
        email: "suresh.o@test.com",
        username: "suresh",
        password: "password",
        branch: "Mumbai",
        active: true,
        role: "Operator",
      },
      {
        id: "U-7",
        name: "Deepak Verma",
        email: "deepak.m@test.com",
        username: "deepak",
        password: "password",
        branch: "Chennai",
        active: true,
        role: "Manager",
      },
      {
        id: "U-8",
        name: "Meena Iyer",
        email: "meena.o@test.com",
        username: "meena",
        password: "password",
        branch: "Chennai",
        active: false,
        role: "Operator",
      },
      {
        id: "U-9",
        name: "Kunal Kapoor",
        email: "kunal.v@test.com",
        username: "kunal",
        password: "password",
        branch: "Delhi",
        active: true,
        role: "Viewer",
      },
      {
        id: "U-10",
        name: "Neha Roy",
        email: "neha.o@test.com",
        username: "neha",
        password: "password",
        branch: "Bangalore",
        active: true,
        role: "Operator",
      },
    ],
    roles: [
      { name: "Admin", description: "Full system administration and control." },
      {
        name: "Manager",
        description: "Department head access for approvals and monitoring.",
      },
      {
        name: "Operator",
        description: "Operational data entry and quote processing.",
      },
      {
        name: "Viewer",
        description: "Restricted read-only access for monitoring.",
      },
    ],
    roleAccess: [
      {
        roleName: "Admin",
        branch: "any",
        canView: true,
        canAdd: true,
        canEdit: true,
        canDelete: true,
      },
      {
        roleName: "Manager",
        branch: "any",
        canView: true,
        canAdd: true,
        canEdit: true,
        canDelete: false,
      },
      {
        roleName: "Operator",
        branch: "any",
        canView: true,
        canAdd: true,
        canEdit: false,
        canDelete: false,
      },
      {
        roleName: "Viewer",
        branch: "any",
        canView: true,
        canAdd: false,
        canEdit: false,
        canDelete: false,
      },
    ],
  };
};

const initialState = getInitialState();

export const erpSlice = createSlice({
  name: "erp",
  initialState,
  reducers: {
    addInquiry: (state, action) => {
      state.inquiries.unshift(action.payload);
      localStorage.setItem("erpData", JSON.stringify(state));
    },
    updateInquiryStatus: (state, action) => {
      const { id, status } = action.payload;
      const index = state.inquiries.findIndex((i) => i.id === id);
      if (index !== -1) {
        state.inquiries[index].status = status;
        localStorage.setItem("erpData", JSON.stringify(state));
      }
    },
    addQuote: (state, action) => {
      state.quotes.unshift(action.payload);
      localStorage.setItem("erpData", JSON.stringify(state));
    },
    updateQuoteStatus: (state, action) => {
      const { id, status } = action.payload;
      const index = state.quotes.findIndex((q) => q.id === id);
      if (index !== -1) {
        state.quotes[index].status = status;
        localStorage.setItem("erpData", JSON.stringify(state));
      }
    },
    addUser: (state, action) => {
      state.users.push(action.payload);
      localStorage.setItem("erpData", JSON.stringify(state));
    },
    updateUserRole: (state, action) => {
      const { id, role } = action.payload;
      const index = state.users.findIndex((u) => u.id === id);
      if (index !== -1) {
        state.users[index].role = role;
        localStorage.setItem("erpData", JSON.stringify(state));
      }
    },
    addRole: (state, action) => {
      state.roles.push(action.payload);
      localStorage.setItem("erpData", JSON.stringify(state));
    },
    addRoleAccess: (state, action) => {
      state.roleAccess.push(action.payload);
      localStorage.setItem("erpData", JSON.stringify(state));
    },
    updateRoleAccess: (state, action) => {
      const { roleName, branch, ...updates } = action.payload;
      const index = state.roleAccess.findIndex(
        (ra) => ra.roleName === roleName && ra.branch === branch,
      );
      if (index !== -1) {
        state.roleAccess[index] = { ...state.roleAccess[index], ...updates };
        localStorage.setItem("erpData", JSON.stringify(state));
      }
    },
    deleteRoleAccess: (state, action) => {
      const { roleName, branch } = action.payload;
      state.roleAccess = state.roleAccess.filter(
        (ra) => !(ra.roleName === roleName && ra.branch === branch),
      );
      localStorage.setItem("erpData", JSON.stringify(state));
    },
    updateUser: (state, action) => {
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...action.payload };
        localStorage.setItem("erpData", JSON.stringify(state));
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
      localStorage.setItem("erpData", JSON.stringify(state));
    },
  },
});

export const {
  addInquiry,
  updateInquiryStatus,
  addQuote,
  updateQuoteStatus,
  addUser,
  updateUserRole,
  addRole,
  addRoleAccess,
  updateRoleAccess,
  deleteRoleAccess,
  updateUser,
  deleteUser,
} = erpSlice.actions;

export default erpSlice.reducer;
