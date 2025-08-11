import React, { use, useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [userEdit, setUserEdit] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL;
  useEffect(() => {
    getAllData();
  }, []);

  // display data
  async function getAllData() {
    const response = await axios.get(API_URL);
    setUsers(response.data);
  }

  // add data
  async function addData(e) {
    e.preventDefault();
    if (!nama || !email) {
      return;
    }

    const response = await axios.post(API_URL, { nama, email });
    setNama("");
    setEmail("");
    getAllData();
  }

  // edit data
  function editData(data) {
    setUserEdit(data);
    setNama(data.nama);
    setEmail(data.email);
  }

  // update data
  async function updateData(e) {
    e.preventDefault();
    if (!nama || !email) {
      return;
    }

    const response = await axios.put(API_URL + '/' + userEdit.id, { nama, email });
    setNama("");
    setEmail("");
    getAllData();
  }

  // handleClick
  async function handleClick(e) {
    e.preventDefault();

    if (userEdit) {
      await updateData(e);
    }
    else {
      await addData(e);
    }
    

  }

  // delete Data 

  async function deleteData(id) {
    const response = await axios.delete(API_URL+"/"+id)
    getAllData()
  }

  // tambah data
  return (
    <div className="wrapper">
      <div className="header">
        <h3>{userEdit ? 'Edit Pengguna ' : "Tambah Pengguna"}</h3>
        <form className="input-box" type="submit" onSubmit={handleClick}>
          <input
            type="text"
            placeholder="Nama"
            value={nama}
            onChange={(e) => {
              setNama(e.target.value);
            }}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">{userEdit ? 'Update Data' : 'Tambahkan Data'}</button>
        </form>
      </div>
      <div className="data-pengguna">
        <h3>Data Pengguna</h3>
        <ul>
          {users.map((user) => (
            <li>
              <div>
                {user.nama} <span className="email">({user.email})</span>
              </div>
              <div>
                <a href="#" className="edit" onClick={() => editData(user)}>
                  Edit
                </a>{" "}
                -{" "}
                <a href="#" className="delete" onClick={() => deleteData(user.id)}>
                  Delete
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
