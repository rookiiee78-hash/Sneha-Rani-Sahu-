
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminAboutPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Manage About Section</CardTitle>
          <CardDescription>
            Update the content for your &quot;About Me&quot; section here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Here you can edit your bio and other information that appears on the about page.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
