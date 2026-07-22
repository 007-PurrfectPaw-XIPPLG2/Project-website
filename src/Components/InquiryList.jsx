import React, { useEffect, useState } from "react";
import "./InquiryList.css";

function InquiryList() {
    const [data, setData] = useState([]);

    useEffect(() => {
    fetchData();
}, []);

const fetchData = async () => {
    try {
    const response = await fetch("http://localhost:5000/api/inquiry");
    const result = await response.json();
    setData(result);
    } catch (error) {
    console.error("Error:", error);
    }
};

const handleAdd = () => {
    console.log("Tambah Data");
};

const handleEdit = (item) => {
    console.log("Edit Data:", item);
};

return (
    <div className="container">
    <div className="button-group">
        <button className="btn edit-btn">Edit</button>
        <button className="btn add-btn" onClick={handleAdd}>
        Add
        </button>
    </div>

    <table className="inquiry-table">
        <thead>
        <tr>
            <th>No</th>
            <th>Akun</th>
            <th>Ref</th>
            <th>Debit</th>
            <th>Kredit</th>
            <th>Tanggal</th>
            <th>Aksi</th>
        </tr>
        </thead>

        <tbody>
        {data.length > 0 ? (
            data.map((item, index) => (
            <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.akun}</td>
                <td>{item.ref}</td>
                <td>{item.debit}</td>
                <td>{item.kredit}</td>
                <td>{item.tanggal}</td>
                <td>
                <button
                    className="btn-edit"
                    onClick={() => handleEdit(item)}
                >
                    Edit
                </button>
                </td>
            </tr>
            ))
        ) : (
            <tr>
            <td colSpan="7" className="empty">
                Tidak ada data
            </td>
            </tr>
        )}
        </tbody>
    </table>
    </div>
);
}

export default InquiryList;