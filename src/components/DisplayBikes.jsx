import React, { useEffect, useState } from "react";
import "./DisplayBikes.css";

export default function DisplayBikes() {
  const [bikes, setBikes] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [ageFilter, setAgeFilter] = useState("all");

  const [loading, setLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedBike, setSelectedBike] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    bikeNumber: "",
    age: "",
    phoneNumber: ""
  });

  useEffect(() => {
    fetch("http://localhost:8080/getAllBiketaxi", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        const arr = Array.isArray(data) ? data : [];
        setBikes(arr);
        setFiltered(arr);
      })
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  // ---------------------------------------------------
  // Age Dropdown Filter Logic
  // ---------------------------------------------------
  useEffect(() => {
    let f = [...bikes];

    if (ageFilter === "lt30") {
      f = f.filter((b) => Number(b.age) < 30);
    } else if (ageFilter === "gt30") {
      f = f.filter((b) => Number(b.age) > 30);
    }

    setFiltered(f);
    setCurrentPage(1);
  }, [ageFilter, bikes]);

  // ---------------------------------------------------
  // Pagination Logic
  // ---------------------------------------------------
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = filtered.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  // Open modal with selected bike
  const handleRowClick = (bike) => {
    setSelectedBike(bike);
    setEditForm({
      name: bike.name,
      bikeNumber: bike.bikeNumber,
      age: bike.age.toString(),
      phoneNumber: bike.phoneNumber
    });
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedBike(null);
  };

  // Handle edit form submission
  const handleUpdate = async () => {
    if (!selectedBike) return;
    try {
      const response = await fetch(`http://localhost:8080/updateBiketaxi/${selectedBike.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editForm.name,
          bikeNumber: editForm.bikeNumber,
          age: parseInt(editForm.age),
          phoneNumber: editForm.phoneNumber
        })
      });
      if (response.ok) {
        const updated = await response.json();
        setBikes(bikes.map(b => b.id === updated.id ? updated : b));
        closeModal();
      }
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!selectedBike) return;
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      const response = await fetch(`http://localhost:8080/deleteBiketaxi/${selectedBike.id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        setBikes(bikes.filter(b => b.id !== selectedBike.id));
        closeModal();
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="bikes-container">
      <h3 className="title">Submitted Applications</h3>

      {/* Filter Section */}
      <div className="filter-section">
        <select
          className="filter-input"
          value={ageFilter}
          onChange={(e) => setAgeFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="lt30">Age &lt; 30</option>
          <option value="gt30">Age &gt; 30</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <p className="loading-text">Loading...</p>
      ) : (
        <>
          <table className="bikes-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Bike Number</th>
                <th>Age</th>
                <th>Phone Number</th>
              </tr>
            </thead>

            <tbody>
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-data">
                    No matching records found
                  </td>
                </tr>
              ) : (
                currentItems.map((b) => (
                  <tr key={b.id} onClick={() => handleRowClick(b)} style={{ cursor: "pointer" }}>
                    <td>{b.id}</td>
                    <td>{b.name}</td>
                    <td>{b.bikeNumber}</td>
                    <td>{b.age}</td>
                    <td>{b.phoneNumber}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="pagination">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            <span className="page-info">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Edit/Delete Modal */}
      {showModal && selectedBike && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Edit Bike Details</h3>
            <div className="modal-form-group">
              <label>Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              />
            </div>
            <div className="modal-form-group">
              <label>Bike Number</label>
              <input
                type="text"
                value={editForm.bikeNumber}
                onChange={(e) => setEditForm({ ...editForm, bikeNumber: e.target.value })}
              />
            </div>
            <div className="modal-form-group">
              <label>Age</label>
              <input
                type="number"
                value={editForm.age}
                onChange={(e) => setEditForm({ ...editForm, age: e.target.value })}
              />
            </div>
            <div className="modal-form-group">
              <label>Phone Number</label>
              <input
                type="text"
                value={editForm.phoneNumber}
                onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
              />
            </div>
            <div className="modal-buttons">
              <button className="btn-update" onClick={handleUpdate}>Update</button>
              <button className="btn-delete" onClick={handleDelete}>Delete</button>
              <button className="btn-cancel" onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
