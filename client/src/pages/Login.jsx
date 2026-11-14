function Login() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="h-96 py-10 px-24 border bg-emerald-400">
        <form className="">
          <div className="flex justify-center items-start mb-10">
            <h1 className="font-semibold">Login</h1>
          </div>
          <div className="mb-2">
            <label htmlFor="number">Phone Number</label>
            <input
              type="text"
              id="number"
              placeholder="Phone Number"
              className="block"
            />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              type="text"
              id="password"
              placeholder="password"
              className="block"
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
