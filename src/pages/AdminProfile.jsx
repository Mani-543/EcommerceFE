function AdminProfile() {
  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-6">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <div className="text-center">

          <div className="w-28 h-28 bg-blue-600 text-white text-4xl font-bold rounded-full flex items-center justify-center mx-auto">
            {userInfo?.name?.charAt(0)}
          </div>

          <h2 className="text-3xl font-bold mt-5">
            {userInfo?.name}
          </h2>

          <p className="text-gray-500 mt-2">
            {userInfo?.email}
          </p>

          <span className="inline-block mt-4 px-4 py-2 bg-red-100 text-red-600 rounded-full">
            Administrator
          </span>

        </div>

        <div className="mt-10 border-t pt-6">

          <div className="mb-4">
            <h3 className="font-semibold">
              Name
            </h3>

            <p>{userInfo?.name}</p>
          </div>

          <div>
            <h3 className="font-semibold">
              Email
            </h3>

            <p>{userInfo?.email}</p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminProfile;