import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Admin() {

  const [enquiries, setEnquiries] = useState([]);
  const navigate = useNavigate();
  const deleteEnquiry = async (id) => {

    try {

      await fetch(`http://localhost:5000/api/enquiries/${id}`, {
        method: "DELETE",
      });

      setEnquiries(
        enquiries.filter((item) => item._id !== id)
      );

    } catch (error) {

      console.log(error);

      alert("Delete failed");

    }
  };
const handleLogout = () => {

  localStorage.removeItem("isAdmin");

  navigate("/login");
};
  useEffect(() => {

    fetch("http://localhost:5000/api/enquiries")
      .then((res) => res.json())
      .then((data) => {
        setEnquiries(data);
      });

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-10">

   <div className="flex items-center justify-between mb-10">

  <h1 className="text-4xl font-bold text-blue-900">
    Admin Dashboard
  </h1>
<a
  href="http://localhost:5000/api/enquiries/export/excel"
  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold inline-block mb-6"
>
  Export to Excel
</a>
  <button
    onClick={handleLogout}
    className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl"
  >
    Logout
  </button>

</div>

      <div className="grid gap-6">

        {enquiries.map((item) => (

          <div
            key={item._id}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >

            <h2 className="text-2xl font-bold text-blue-500">
              {item.name}
            </h2>

            <p className="mt-2">
               Contact : {item.phone}
            </p>

            <p>
               Project : {item.projectType}
            </p>
            <p>
                Location : {item.location}
                </p>

            <p className="mt-4 text-gray-600">
             Notes : {item.message}
            </p>
            <p className="mt-3 text-sm text-gray-500">
                
  Dated :
  {" "}
  {new Date(item.createdAt).toLocaleString()}
</p>

<a
href={`https://wa.me/91${item.phone}?text=${encodeURIComponent(
`Hello ${item.name},

Thank you for contacting SD Enterprises.

Project Type: ${item.projectType}
Location: ${item.location}

We will contact you shortly.`
  )}`}
target="_blank"
rel="noreferrer"
className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg inline-block"

>

WhatsApp </a>

            <button
              onClick={() => deleteEnquiry(item._id)}
              className="mt-5 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
    
  );
}

