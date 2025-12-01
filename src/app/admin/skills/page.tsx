
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminSkillsPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Skills</CardTitle>
          <CardDescription>
            Update the list of technologies and skills you are proficient with.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            Add or remove skills from your technical arsenal.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
