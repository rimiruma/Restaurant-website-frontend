import { auth, signOut } from "@/auth";
import NavbarClient from "./NavbarClient";

const Navbar = async () => {
  const session = await auth();

  async function handleSignOut() {
    "use server";
    await signOut();
  }

  return <NavbarClient session={session} signOutAction={handleSignOut} />;
};

export default Navbar;
