import UserTable from '@/components/UserTable';
import { Title } from '@/components/ui';

export default function ManageUsers() {
  return (<><Title>Manage users</Title><UserTable role="user" /></>);
}
