
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminContactPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Contact Information</CardTitle>
          <CardDescription>
            Update your contact details and social media links.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Here you can manage the information displayed on your contact section. You might also view contact form submissions in a future update.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
