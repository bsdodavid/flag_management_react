import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import NotifyUsers from "../overlays/snackbar";

interface User {
    _id?:string
    name: string,
    age: string,
    email: string
}

const UserComponent = () => {
  const UPDATE_FORM = `${import.meta.env.VITE_API_BASE_URL}/utility/update-form`;
  const CREATE_FORM = `${import.meta.env.VITE_API_BASE_URL}/utility/create-form`;
  const FETCH_FORMS = `${import.meta.env.VITE_API_BASE_URL}/utility/fetch-forms`

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: ""
  });

  const [users, setUsers] = useState<User[]>([]);
  const [editId, setEditId] = useState(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  // FETCH USERS
  const fetchUsers = async () => {
    const user = sessionStorage.getItem('user');
    let userEmail = '';
    if (user && user.length>0) {
        const parsedUser = JSON.parse(user);
        if(parsedUser.data && parsedUser.data.email){
            userEmail = parsedUser.data.email;
        }
    }

    try {
      const response = await axios.get(FETCH_FORMS, {
        params: {
            user_email: userEmail
        }
      });

      setUsers(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e:any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();

    const user = sessionStorage.getItem('user');
    let userEmail = '';
    if (user) {
        const parsedUser = JSON.parse(user);
        if(parsedUser.data && parsedUser.data.email){
            userEmail = parsedUser.data.email;
        }
    }
    try {
        let response;
      if (editId) {
        response = await axios.post(`${UPDATE_FORM}/${editId}`, {form:formData, action:'f_k_update', user_email:userEmail});
        setEditId(null);
      } else {
        response = await axios.post(CREATE_FORM, {form:formData, action:'f_k_create', user_email:userEmail});
      }

      if(response && response.data.success){
        setMessage(response.data.message);
        setIsOpen(true);
      }

      setFormData({
        name: "",
        age: "",
        email: ""
      });

      fetchUsers();
    } catch (error:any) {
       console.log(error);
       setMessage(
            error.response?.data?.message ||
            "Something went wrong"
        );
       setIsOpen(true);
    }
  };

  const handleDelete = async (id:any) => {
    try {
        const user = sessionStorage.getItem('user');
        let userEmail = '';
        if (user && user.length>0) {
            const parsedUser = JSON.parse(user);
            if(parsedUser.data && parsedUser.data.email){
                userEmail = parsedUser.data.email;
            }
        }
        
        const response = await axios.post(`${UPDATE_FORM}/${id}`, {form:formData, action:'f_k_delete', user_email:userEmail});
        if(response && response.data.success){
            setMessage(response.data.message);
            setIsOpen(true);
        }
        fetchUsers();

    } catch (error:any) {
        console.log(error);
        setMessage(
            error.response?.data?.message ||
            "Something went wrong"
        );
       setIsOpen(true);
    }
  };

  const handleEdit = (user:User) => {
    setFormData({
      name: user.name,
      age: user.age,
      email: user.email
    });

    setEditId(user._id);
  };

  const handleSnackBarClose = () => {
    setIsOpen(false);
  };

  return (
    <div
      style={{
        width: "80%",
        margin: "30px auto",
        fontFamily: "Arial"
      }}
    >

      <h2>CRUD Application</h2>

      {/* FORM */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>

      </form>

      {/* TABLE */}
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
        style={{ marginTop: "20px" }}
      >

        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user._id}>

                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>

                <td>

                  <button
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(user._id)}
                    style={{ marginLeft: "10px" }}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">
                No Data Found
              </td>
            </tr>
          )}

        </tbody>

      </table>
      <NotifyUsers message={message} isOpen={isOpen} severity="info" handleClose={handleSnackBarClose}/>
    </div>
  );
};

export default UserComponent;