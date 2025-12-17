import { Outlet, useNavigate } from "react-router";

export default function DefaultLayout() {
  const navigate = useNavigate();

  return (
    <>
      <section className="p-2 hover:cursor-pointer">
        <span className="text-lg underline" onClick={() => navigate(-1)}>
          &lt; Back
        </span>
      </section>

      <Outlet />
    </>
  );
}
