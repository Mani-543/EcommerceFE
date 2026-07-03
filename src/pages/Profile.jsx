import { useState } from "react";

function Profile() {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const [name] = useState(userInfo?.name || "");
  const [email] = useState(userInfo?.email || "");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-8">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">

          <div className="flex items-center gap-6">

            <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-4xl font-bold">
              {name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {name}
              </h1>

              <p className="text-gray-500">
                {email}
              </p>

              <span className="inline-block mt-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Active User
              </span>
            </div>

          </div>

        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Profile Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block text-gray-500 mb-2">
                Username
              </label>

              <input
                type="text"
                value={name}
                readOnly
                className="w-full border rounded-lg p-3 bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-500 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                readOnly
                className="w-full border rounded-lg p-3 bg-gray-50"
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
} 
export default Profile;