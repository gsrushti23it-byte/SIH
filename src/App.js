import React, { useState, useEffect } from "react";

// Scholarship Data (updated with more schemes)
const scholarships = [
  { name: "Central Sector Scheme", college: "All India", category: "Government", eligibility: "Meritorious students", amount: 12000, deadline: "2025-10-31", details: "Central govt scholarship for top students across India." },
  { name: "PM-USP Jammu & Kashmir", college: "Jammu & Kashmir", category: "Government", eligibility: "Students from J&K", amount: 30000, deadline: "2025-10-31", details: "Special scholarship for students from J&K." },
  { name: "Namo Saraswati Yojana", college: "Gujarat", category: "State", eligibility: "Science students", amount: 25000, deadline: "2025-10-31", details: "State govt scholarship for top science students in Gujarat." },
  { name: "HDFC Educational Crisis", college: "All India", category: "Private", eligibility: "Underprivileged students", amount: 75000, deadline: "2025-10-31", details: "Private scholarship by HDFC for students facing financial crises." },
  { name: "Reliance Foundation", college: "All India", category: "Private", eligibility: "Meritorious students", amount: 600000, deadline: "2025-10-31", details: "Scholarship by Reliance Foundation for high-achieving students." },
  { name: "L&T Build-India", college: "IITs", category: "Private", eligibility: "M.Tech students", amount: "Full Tuition", deadline: "2025-10-31", details: "Full tuition scholarship for M.Tech students in IITs." },
  { name: "Aditya Birla Group", college: "IIMs", category: "Private", eligibility: "Top MBA aspirants", amount: 300000, deadline: "2025-10-31", details: "Scholarship for top MBA aspirants by Aditya Birla Group." },
  { name: "ZScholars Program 2024-25", college: "Delhi, Pune, Bengaluru, Chennai", category: "Private", eligibility: "60% in Class 12, family income < ₹8L", amount: 50000, deadline: "2025-03-09", details: "Scholarship by ZS Associates for meritorious students in specific cities." },
  { name: "DXC Progressing Minds Scholarship 2025-26", college: "All India", category: "Private", eligibility: "Women & transgender students in STEM, family income ≤ ₹4L", amount: 50000, deadline: "2025-09-30", details: "Scholarship for women and transgender students in STEM by DXC Technology." },

  // 🔹 Added new ones
  { name: "National Means-cum-Merit Scholarship (NMMS)", college: "All India", category: "Government", eligibility: "Class 8 students from low-income families", amount: 12000, deadline: "2025-11-15", details: "Scholarship to prevent dropouts at Class 8, supporting bright students." },
  { name: "AICTE Pragati Scholarship", college: "All India (AICTE colleges)", category: "Government", eligibility: "Girl students in technical education", amount: 50000, deadline: "2025-12-31", details: "Scholarship for girl students pursuing technical education in AICTE-approved colleges." },
  { name: "AICTE Saksham Scholarship", college: "All India (AICTE colleges)", category: "Government", eligibility: "Differently-abled students in technical education", amount: 50000, deadline: "2025-12-31", details: "Financial support for differently-abled students in AICTE-approved institutions." },
  { name: "INSPIRE Scholarship for Higher Education (SHE)", college: "All India", category: "Government", eligibility: "Top 1% Class 12 science students", amount: 80000, deadline: "2025-11-30", details: "Scholarship for bright science students to pursue higher education." },
  { name: "Maulana Azad National Fellowship", college: "All India", category: "Government", eligibility: "Minority community students (PhD/MPhil)", amount: 25000, deadline: "2025-12-31", details: "Fellowship for minority students pursuing higher studies (PhD/MPhil)." },
  { name: "Post Matric Scholarship (SC/ST/OBC)", college: "All India", category: "Government", eligibility: "SC/ST/OBC students", amount: 30000, deadline: "2025-12-31", details: "Scholarship for socially disadvantaged groups at post-matric levels." },
  { name: "Eklavya Scholarship", college: "Maharashtra", category: "State", eligibility: "Graduates from Maharashtra scoring 60%+", amount: 5000, deadline: "2025-10-15", details: "Scholarship for Maharashtra graduates pursuing post-graduation." },
  { name: "Vidyasaarathi Scholarship by NSDL", college: "All India", category: "Private", eligibility: "Students from economically weaker sections", amount: 25000, deadline: "2025-11-30", details: "Corporate-funded scholarships managed by NSDL e-Gov for needy students." },
  { name: "Kotak Kanya Scholarship", college: "All India", category: "Private", eligibility: "Girl students from underprivileged backgrounds", amount: 150000, deadline: "2025-09-15", details: "Scholarship by Kotak Education Foundation to support girls’ higher education." },
  { name: "Tata Trusts Scholarship", college: "All India", category: "Private", eligibility: "Higher education aspirants in India and abroad", amount: "Variable", deadline: "2025-12-31", details: "Tata Trusts scholarships for higher studies in India and abroad." },
  { name: "ONGC Scholarship", college: "All India", category: "Corporate", eligibility: "SC/ST/OBC and economically weaker section students", amount: 48000, deadline: "2025-12-15", details: "ONGC scholarships for meritorious students from disadvantaged backgrounds." },
  { name: "Kishore Vaigyanik Protsahan Yojana (KVPY)", college: "All India", category: "Government", eligibility: "Science stream students Class 11–1st year UG", amount: 70000, deadline: "2025-08-31", details: "Research fellowship for students interested in science and research careers." }
];

const ScholarshipTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);

  // Load bookmarks
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarkedScholarships") || "[]");
    setBookmarks(saved);
  }, []);

  // Save bookmarks
  useEffect(() => {
    localStorage.setItem("bookmarkedScholarships", JSON.stringify(bookmarks));
  }, [bookmarks]);

  const categories = ["All", ...new Set(scholarships.map(s => s.category))];

  // Filter scholarships
  const filtered = scholarships.filter(s =>
    (s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     s.college.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (categoryFilter === "All" || s.category === categoryFilter)
  );

  // Toggle bookmark
  const toggleBookmark = (name) => {
    setBookmarks(prev => prev.includes(name) ? prev.filter(b => b !== name) : [...prev, name]);
  };

  // Export CSV
  const exportCSV = () => {
    const headers = ["Name", "College", "Category", "Eligibility", "Amount", "Deadline"];
    const rows = filtered.map(s => [s.name, s.college, s.category, s.eligibility, s.amount, s.deadline]);
    let csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "scholarships.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f9fafe", minHeight: "100vh", paddingBottom: "40px" }}>
      {/* Header */}
      <header style={{ background: "#1e3a8a", color: "white", padding: "20px", textAlign: "center" }}>
        <h1 style={{ margin: 0 }}>College Scholarship Information</h1>
        <p style={{ margin: 0 }}>Details of scholarships provided by various colleges</p>
      </header>

      {/* Search & Filter */}
      <div style={{ width: "90%", margin: "20px auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search by scholarship or college"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ padding: "10px", width: "60%", borderRadius: "5px", border: "1px solid #ddd" }}
        />
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ddd" }}
        >
          {categories.map((cat, i) => <option key={i} value={cat}>{cat}</option>)}
        </select>
        <button onClick={exportCSV} style={{ padding: "10px", borderRadius: "5px", background: "#1e3a8a", color: "white", border: "none", cursor: "pointer" }}>Download CSV</button>
      </div>

      {/* Scholarship Table */}
      <table style={{ width: "90%", margin: "0 auto", borderCollapse: "collapse", background: "white", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        <thead>
          <tr style={{ background: "#1e3a8a", color: "white" }}>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>College</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Eligibility</th>
            <th style={thStyle}>Amount</th>
            <th style={thStyle}>Deadline</th>
            <th style={thStyle}>Bookmark</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((sch, index) => (
            <tr key={index} style={{ background: index % 2 === 0 ? "white" : "#f1f5ff" }}>
              <td style={tdStyle}>
                <span style={{ color: "#1e3a8a", cursor: "pointer", textDecoration: "underline" }} onClick={() => setSelectedScholarship(sch)}>{sch.name}</span>
              </td>
              <td style={tdStyle}>{sch.college}</td>
              <td style={tdStyle}>
                <span style={{ padding: "3px 8px", borderRadius: "4px", background: "#cfe2ff", color: "#1e3a8a", fontWeight: "bold" }}>{sch.category}</span>
              </td>
              <td style={tdStyle}>{sch.eligibility}</td>
              <td style={tdStyle}>
                {sch.amount === "Full Tuition" || sch.amount === "Variable" ? sch.amount : `₹${sch.amount.toLocaleString()}`}
              </td>
              <td style={tdStyle}>{new Date(sch.deadline).toLocaleDateString()}</td>
              <td style={tdStyle}>
                <button onClick={() => toggleBookmark(sch.name)} style={{ cursor: "pointer", background: "none", border: "none" }}>
                  {bookmarks.includes(sch.name) ? "⭐" : "☆"}
                </button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>No scholarships found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal */}
      {selectedScholarship && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <h2>{selectedScholarship.name}</h2>
            <p><strong>College:</strong> {selectedScholarship.college}</p>
            <p><strong>Category:</strong> {selectedScholarship.category}</p>
            <p><strong>Eligibility:</strong> {selectedScholarship.eligibility}</p>
            <p><strong>Amount:</strong> {selectedScholarship.amount === "Full Tuition" || selectedScholarship.amount === "Variable" ? selectedScholarship.amount : `₹${selectedScholarship.amount.toLocaleString()}`}</p>
            <p><strong>Deadline:</strong> {new Date(selectedScholarship.deadline).toLocaleDateString()}</p>
            <p><strong>Details:</strong> {selectedScholarship.details}</p>
            <button onClick={() => setSelectedScholarship(null)} style={{ marginTop: "10px", padding: "8px 12px", borderRadius: "5px", border: "none", background: "#1e3a8a", color: "white", cursor: "pointer" }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// Styles
const thStyle = { border: "1px solid #ddd", padding: "12px", textAlign: "center" };
const tdStyle = { border: "1px solid #ddd", padding: "12px", textAlign: "center" };
const modalOverlay = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 };
const modalContent = { background: "white", padding: "20px", borderRadius: "8px", width: "400px", maxHeight: "80vh", overflowY: "auto" };

export default ScholarshipTable;
