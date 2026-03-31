import { useSelector, useDispatch } from 'react-redux';
import { setUser, clearUser, setAuthLoading } from '../store/slices/authSlice';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { data: session, status } = useSession();
  const authState = useSelector((state) => state.auth);

  useEffect(() => {
    if (status === 'loading') {
      dispatch(setAuthLoading(true));
    } else if (status === 'authenticated') {
      dispatch(setUser(session.user));
    } else {
      dispatch(clearUser());
    }
  }, [session, status, dispatch]);

  return {
    ...authState,
    isAuthenticated: status === 'authenticated',
  };
};
