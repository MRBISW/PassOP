
import React, { useEffect, useState } from "react";
import plusIcon from "../assets/plus.svg";
import hideIcon from "../assets/image.png";
import showIcon from "../assets/eye.png";

const Manager = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    site: "",
    username: "",
    password: ""
  });

  const [password, setPassword] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load passwords from LocalStorage
  useEffect(() => {
    try {
      const passwords = localStorage.getItem("passwords");

      if (passwords) {
        const parsedPasswords = JSON.parse(passwords);

        if (Array.isArray(parsedPasswords)) {
          setPassword(parsedPasswords);
        }
      }
    } catch (error) {
      console.error("Error loading passwords:", error);
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Save and Update Password
  const savePassword = () => {
    if (
      !form.site.trim() ||
      !form.username.trim() ||
      !form.password.trim()
    ) {
      alert("Please fill all fields!");
      return;
    }

    let url = form.site.trim();

    // Add https:// if missing
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }

    // Validate URL
    try {
      const parsedURL = new URL(url);

      if (
        !["http:", "https:"].includes(parsedURL.protocol) ||
        !parsedURL.hostname.includes(".")
      ) {
        throw new Error("Invalid URL");
      }
    } catch {
      alert("Not Found! Please enter a valid URL.");
      return;
    }

    const updatedPasswords = [...password];

    const newEntry = {
      ...form,
      site: url
    };

    if (editIndex !== null) {
      // Update existing password
      updatedPasswords[editIndex] = newEntry;
    } else {
      // Add new password
      updatedPasswords.push(newEntry);
    }

    setPassword(updatedPasswords);

    localStorage.setItem(
      "passwords",
      JSON.stringify(updatedPasswords)
    );

    setForm({
      site: "",
      username: "",
      password: ""
    });

    setEditIndex(null);
  };

  // Edit Password
  const editPassword = (index) => {
    setForm({ ...password[index] });
    setEditIndex(index);
    setShowPassword(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Copy Password
  const copyPassword = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Password copied successfully!");
    } catch (error) {
      alert("Unable to copy password!");
    }
  };

  // Delete Individual Password
  const deletePassword = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this password?"
    );

    if (confirmDelete) {
      const updatedPasswords = password.filter(
        (item, i) => i !== index
      );

      setPassword(updatedPasswords);

      localStorage.setItem(
        "passwords",
        JSON.stringify(updatedPasswords)
      );

      if (editIndex === index) {
        setEditIndex(null);
        setForm({
          site: "",
          username: "",
          password: ""
        });
      } else if (editIndex !== null && editIndex > index) {
        setEditIndex(editIndex - 1);
      }
    }
  };

  // Clear All Passwords
  const clearAllPasswords = () => {
    const confirmClear = window.confirm(
      "Are you sure you want to delete ALL saved passwords?"
    );

    if (confirmClear) {
      setPassword([]);
      setEditIndex(null);

      setForm({
        site: "",
        username: "",
        password: ""
      });

      localStorage.removeItem("passwords");
    }
  };

  return (
    <>
      {/* Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-size-[6rem_4rem]">
      </div>

      <div className="w-full max-w-4xl mx-auto my-7 px-4">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-500">&lt;</span>
          Pass
          <span className="text-green-500">OP/&gt;</span>
        </h1>

        <p className="text-green-900 text-xl text-center">
          Your own Password Manager
        </p>

        {/* Input Form */}
        <div className="flex flex-col p-4 text-black gap-4">

          {/* Website URL */}
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border border-green-500 p-3 py-2"
            type="text"
            name="site"
          />

          <div className="flex flex-col sm:flex-row w-full gap-3">

            {/* Username */}
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="rounded-full border border-green-500 p-3 py-2 w-full"
              name="username"
              type="text"
            />

            {/* Password */}
            <div className="relative w-full">

              <input
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 p-3 py-2 w-full pr-10"
                name="password"
                type={showPassword ? "text" : "password"}
              />

              <span
                className="absolute right-3 top-2 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                <img
                  src={showPassword ? showIcon : hideIcon}
                  alt="Toggle password visibility"
                  className="w-5 h-5"
                />
              </span>

            </div>
          </div>

          {/* Add / Update Button */}
          <button
            onClick={savePassword}
            className="flex w-fit mx-auto items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-2 cursor-pointer transition-all rounded-full"
          >
            <img
              src={plusIcon}
              alt="Add"
              className="w-6 h-6"
            />

            {editIndex !== null
              ? "Update Password"
              : "Add Password"}
          </button>

          {/* Cancel Edit */}
          {editIndex !== null && (
            <button
              onClick={() => {
                setEditIndex(null);
                setForm({
                  site: "",
                  username: "",
                  password: ""
                });
              }}
              className="text-red-600 underline cursor-pointer"
            >
              Cancel Editing
            </button>
          )}

        </div>

        {/* Saved Passwords */}
        <div className="password mt-4">

          <div className="flex justify-between items-center mb-3">

            <h2 className="font-black text-xl">
              Your Passwords
            </h2>

            {password.length > 0 && (
              <button
                onClick={clearAllPasswords}
                className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-full cursor-pointer"
              >
                Clear All
              </button>
            )}

          </div>

          {/* Empty State */}
          {password.length === 0 && (
            <div className="text-center bg-green-100 p-5 rounded-lg">
              No passwords to show!
            </div>
          )}

          {/* Password Table */}
          {password.length > 0 && (
            <div className="overflow-x-auto rounded-md">

              <table className="table-auto w-full">

                <thead className="bg-green-800 text-white">

                  <tr>
                    <th className="py-3 px-3">Website</th>
                    <th className="py-3 px-3">Username</th>
                    <th className="py-3 px-3">Password</th>
                    <th className="py-3 px-3">Action</th>
                  </tr>

                </thead>

                <tbody className="bg-green-100">

                  {password.map((item, index) => (

                    <tr
                      key={index}
                      className="border-b border-green-300"
                    >

                      <td className="py-3 px-3 text-center">
                        <a
                          href={item.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline"
                        >
                          {item.site}
                        </a>
                      </td>

                      <td className="py-3 px-3 text-center">
                        {item.username}
                      </td>

                      <td className="py-3 px-3 text-center">
                        {item.password}
                      </td>

                      {/* Action Icons */}
                      <td className="py-3 px-3">

                        <div className="flex items-center justify-center gap-4">

                          {/* Edit Icon */}
                          <button
                            onClick={() => editPassword(index)}
                            title="Edit Password"
                            className="text-blue-600 hover:text-blue-800 cursor-pointer"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 20h9" />
                              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                            </svg>
                          </button>

                          {/* Copy Icon */}
                          <button
                            onClick={() => copyPassword(item.password)}
                            title="Copy Password"
                            className="text-green-600 hover:text-green-800 cursor-pointer"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect
                                x="8"
                                y="8"
                                width="13"
                                height="13"
                                rx="2"
                              />
                              <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                            </svg>
                          </button>

                          {/* Delete Icon */}
                          <button
                            onClick={() => deletePassword(index)}
                            title="Delete Password"
                            className="text-red-600 hover:text-red-800 cursor-pointer"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 6h18" />
                              <path d="M8 6V4h8v2" />
                              <path d="m19 6-1 14H6L5 6" />
                              <path d="M10 11v5M14 11v5" />
                            </svg>
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </>
  );
};

export default Manager;
