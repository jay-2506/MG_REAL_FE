import { useState } from 'react';
import SEOHead from '@/components/common/SEOHead';
import Badge from '@/components/ui/Badge';
import Select from '@/components/ui/Select';
import Toggle from '@/components/ui/Toggle';
import { useToast } from '@/context/ToastContext';

const INITIAL_USERS = [
  {
    _id: 'usr-sample-1',
    fullName: 'Sample Customer Account',
    email: 'customer.sample@example.com',
    role: 'customer',
    status: 'active',
  },
  {
    _id: 'usr-sample-2',
    fullName: 'Sample Broker Account',
    email: 'broker.sample@example.com',
    role: 'broker',
    status: 'active',
  },
];

export default function ConsoleUsersPage() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const { addToast } = useToast();

  const toggleActive = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u._id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
      )
    );
    addToast({ title: 'Account Status Updated (Preview)' });
  };

  const changeRole = (id, role) => {
    setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
    addToast({ title: 'Role Updated (Preview)', description: `Assigned role: ${role}` });
  };

  return (
    <>
      <SEOHead title="Users & Brokers" noIndex canonicalPath="/console/users" />
      <div className="space-y-6">
        <div>
          <p className="eyebrow-light">Access Control</p>
          <h1 className="mt-1 font-display text-h2 font-medium text-navy-900">
            Customers, Brokers &amp; Roles
          </h1>
          <p className="mt-1 text-xs text-charcoal-600">
            All role permissions (`customer`, `broker`, `admin`, `super_admin`) are enforced on
            the backend in Phase 3 &amp; Phase 6.
          </p>
        </div>

        <div className="overflow-x-auto rounded-sm border border-ivory-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">
              <tr>
                <th className="px-5 py-3.5">Account</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">State</th>
                <th className="px-5 py-3.5 text-right">Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-navy-900">{u.fullName}</p>
                    <p className="text-xs text-charcoal-500">{u.email}</p>
                  </td>
                  <td className="px-5 py-4 w-44">
                    <Select
                      aria-label={`Role for ${u.fullName}`}
                      value={u.role}
                      onChange={(e) => changeRole(u._id, e.target.value)}
                      options={[
                        { value: 'customer', label: 'Customer' },
                        { value: 'broker', label: 'Broker' },
                        { value: 'admin', label: 'Admin' },
                      ]}
                    />
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={u.status === 'active' ? 'navy' : 'ivory'}>{u.status}</Badge>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex">
                      <Toggle
                        checked={u.status === 'active'}
                        onChange={() => toggleActive(u._id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
