
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import { useEffect, useState, useRef } from 'react';
import { getFirestore, collection, query, limit, onSnapshot } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormData = z.infer<typeof formSchema>;

type SocialLink = { name: string; icon: React.FC<any>; url: string; };

export default function Contact() {
  const { toast } = useToast();
  const [contactData, setContactData] = useState({ email: '', github: '', linkedin: '', twitter: '' });
  const [loading, setLoading] = useState(true);
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const db = getFirestore();
    const usersColRef = query(collection(db, 'users'), limit(1));

    const unsubscribeUsers = onSnapshot(usersColRef, (userSnapshot) => {
      if (!userSnapshot.empty) {
        const userId = userSnapshot.docs[0].id;
        const contactColRef = collection(db, 'users', userId, 'contact');
        const contactQuery = query(contactColRef, limit(1));

        const unsubscribeContact = onSnapshot(contactQuery, (contactSnapshot) => {
          if (!contactSnapshot.empty) {
            const data = contactSnapshot.docs[0].data();
            setContactData({
              email: data.email || 'sneha@example.com',
              github: data.github || '#',
              linkedin: data.linkedin || '#',
              twitter: data.twitter || '#'
            });
          } else {
              setContactData({ email: 'sneha@example.com', github: '#', linkedin: '#', twitter: '#'});
          }
          setLoading(false);
        }, (error) => {
            console.error("Error fetching contact data:", error);
            setLoading(false);
        });

        return () => unsubscribeContact();
      } else {
        setContactData({ email: 'sneha@example.com', github: '#', linkedin: '#', twitter: '#'});
        setLoading(false);
      }
    }, (error) => {
        console.error("Error fetching user:", error);
        setLoading(false);
    });

    return () => unsubscribeUsers();
  }, []);

  const socialLinks: SocialLink[] = [
    { name: "GitHub", icon: Github, url: contactData.github },
    { name: "LinkedIn", icon: Linkedin, url: contactData.linkedin },
    { name: "Twitter", icon: Twitter, url: contactData.twitter },
  ].filter(link => link.url && link.url !== '#');

  const onSubmit = async () => {
    if (!formRef.current) return;
    
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
        toast({
            variant: "destructive",
            title: "Configuration Error",
            description: "The contact form is not configured correctly. Please contact the site administrator.",
        });
        return;
    }

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        publicKey
      );
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I will get back to you shortly.",
      });
      form.reset();
    } catch (error) {
      console.error('FAILED...', error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
      });
    }
  };

  return (
    <section id="contact" className="bg-background full-screen-section py-16 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground mb-4">
            Contact
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            Let's Get in Touch
          </h2>
          {loading ? (
             <Skeleton className="h-6 w-1/2 mx-auto mt-4" />
          ) : (
            <p className="mt-4 text-muted-foreground">
              Have a question or want to work together? My email is {contactData.email}
            </p>
          )}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="font-headline text-xl font-semibold">Contact Information</h3>
            <p className="mt-2 text-muted-foreground">
              Feel free to reach out through the form or connect with me on social media.
            </p>
            {loading ? (
                <div className="mt-8 space-y-4">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-10 w-1/2" />
                </div>
            ) : (
                <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <Link href={`mailto:${contactData.email}`} className="hover:text-primary transition-colors">{contactData.email}</Link>
                    </div>
                    {socialLinks.length > 0 && (
                        <div className="flex items-center gap-4">
                            <div className="flex gap-2">
                            {socialLinks.map((social) => (
                                <Button key={social.name} variant="outline" size="icon" asChild>
                                    <Link href={social.url} target="_blank" aria-label={social.name}>
                                        <social.icon className="h-5 w-5" />
                                    </Link>
                                </Button>
                            ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
          </div>
          <div className="lg:col-span-3">
            <Card className="bg-secondary">
              <CardHeader>
                <CardTitle>Send me a message</CardTitle>
                <CardDescription>I'll get back to you as soon as possible.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Your message..." className="min-h-[120px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
