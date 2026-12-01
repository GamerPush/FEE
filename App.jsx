import { useNavigate } from "react-router-dom";
import { useAuthStore } from "./useAuthStore";
import { toast } from "react-toastify";
import { Notes } from "./Notes";
export function App(){
  const user=useAuthStore((s)=>s.user);
  const displayName=user?.user_metadata?.name ?? user?.email ??"";
  const navigate=useNavigate();
  const signOut=useAuthStore((s)=>s.signOut);
  async function handleLogout(){
    const result=await signOut();
    if(result.success){
      toast.success("Signed out successfully");
      navigate("/");
    }
    else{
      toast.error(result.message);
    }
  }
  return(
    <div className="hf fy" style={{gap:"0px"}}>
      <header className="h5 bg50 fxc jsb p2">
        <div>Logo</div>
        <div className="fxc jsb">
          {displayName}
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <section>
        <Notes/>
      </section>
    </div>
  );
}
