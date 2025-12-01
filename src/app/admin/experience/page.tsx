
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminExperiencePage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Experience</CardTitle>
          <CardDescription>
            Add, edit, or remove your work experience entries.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            This is where you'll manage your professional timeline.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
