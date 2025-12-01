
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminProjectsPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Projects</CardTitle>
          <CardDescription>
            Showcase your best work by managing your project portfolio here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            You can add, edit, or delete project entries from this page.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
