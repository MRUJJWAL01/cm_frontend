import {useEffect} from 'react';
import {useAuth} from '../context/AuthContext';
import {isAdmin} from '../utils/access';
import StaffPage from './StaffPage';
import ManagersPage from './ManagersPage';
const logs=console;
export default function PeoplePage(){
 const {user}=useAuth();
 useEffect(()=>{logs.info('Opened staff and managers');if(!user)logs.error('Staff and managers session missing')},[user]);
 return <div className="people-page">{isAdmin(user)&&<section aria-label="Canteen managers"><ManagersPage/></section>}<section aria-label="Staff"><StaffPage/></section></div>;
}
