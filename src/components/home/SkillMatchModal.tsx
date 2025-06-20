'use client';

import { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { suggestProjects, type SkillMatcherInput, type SkillMatcherOutput } from '@/ai/flows/skill-matcher';
import { userPortfolioProjectsForAI } from '@/data/portfolio-data'; // Predefined portfolio projects
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const FormSchema = z.object({
  companyDescription: z.string().min(20, {
    message: "Company/role description must be at least 20 characters.",
  }),
});

export default function SkillMatchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SkillMatcherOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      companyDescription: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const input: SkillMatcherInput = {
        companyDescription: data.companyDescription,
        portfolioProjects: userPortfolioProjectsForAI, // Use predefined projects
      };
      const response = await suggestProjects(input);
      setResult(response);
    } catch (error) {
      console.error("Skill Matcher Error:", error);
      toast({
        title: "Error",
        description: "Failed to get project suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary shadow-md">
          <Wand2 className="mr-2 h-5 w-5" />
          Get Personalized Recs
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Sparkles className="h-6 w-6 mr-2 text-primary" />
            Personalized Project Recommendations
          </DialogTitle>
          <DialogDescription>
            Tell us about the company or role you&apos;re targeting, and we&apos;ll suggest the most relevant items from my portfolio menu!
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="companyDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company/Role Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Looking for a product design intern at a fast-paced fintech startup focused on mobile experiences...'"
                      rows={4}
                      className="resize-none bg-card focus-visible:ring-accent"
                      {...field}
                      aria-describedby="companyDescription-message"
                    />
                  </FormControl>
                  <FormMessage id="companyDescription-message" />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Brewing Suggestions...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Suggest My Order
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>

        {result && (
          <Card className="mt-6 bg-secondary/30">
            <CardHeader>
              <CardTitle className="flex items-center text-primary">
                <Sparkles className="h-5 w-5 mr-2" />
                Chef&apos;s Recommendation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-1">Suggested Projects:</h4>
                {result.suggestedProjects.length > 0 ? (
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    {result.suggestedProjects.map((project, index) => (
                      <li key={index}>{project}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">No specific projects stood out for this description. Try being more specific!</p>
                )}
              </div>
              <div>
                <h4 className="font-semibold mb-1">Reasoning:</h4>
                <p className="text-sm text-muted-foreground italic">{result.reasoning}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  );
}
