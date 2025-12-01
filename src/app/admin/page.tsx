
'use client';

import { useUser } from '@/firebase/auth/use-user';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  const { user } = useUser();

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome to your Admin Panel</CardTitle>
          <CardDescription>
            You are logged in as {user ? user.email : '...'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            This is your dashboard. From here, you can manage all the content on your portfolio website. Use the sidebar navigation to edit your projects, skills, experience, and more.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
