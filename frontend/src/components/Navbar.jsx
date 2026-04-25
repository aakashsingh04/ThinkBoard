import { PlusIcon } from 'lucide-react'
import { Link } from 'react-router'
import { clearAuth, getStoredUser } from '../lib/auth';

const Navbar = () => {
  const user = getStoredUser();

  const handleLogout = () => {
    clearAuth();
    window.location.href = "/auth";
  };

  return (
    <div className='bg-base-300 border-b border-base-content/10'>
        <div className="mx-auto max-w-6xl p-4">
            <div className='flex items-center justify-between'>
                <h1 className='text-3xl font-bold text-primary font-mono tracking-tight'>ThinkBoard</h1>
                <div className='flex items-center gap-4'>
                    {user?.name && <span className='text-sm text-base-content/70'>Hi, {user.name}</span>}
                    <Link to={"/create"} className="btn btn-outline">
                        <PlusIcon className='size-5' />
                        <span>Create</span>
                    </Link>
                    <button type="button" className="btn btn-ghost" onClick={handleLogout}>
                      Logout
                    </button>
                </div>
            </div>

        </div>
       
    </div>
  )
}

export default Navbar
