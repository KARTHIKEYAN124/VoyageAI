import React from "react";
import { Button } from "./Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./Card";
import { Badge } from "./Badge";
import { Input } from "./Input";
import { Progress } from "./Progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./Tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";

/**
 * Component showcase/examples for reference
 * This file demonstrates usage patterns for all UI components
 */

export function ButtonShowcase() {
  return (
    <div className="space-y-4">
      <Button>Default Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      <Button variant="outline">Outline Button</Button>
      <Button variant="destructive">Destructive Button</Button>
      <Button variant="ghost">Ghost Button</Button>
      <Button variant="link">Link Button</Button>
      <div className="space-x-2">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon">+</Button>
      </div>
    </div>
  );
}

export function CardShowcase() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Trip to Paris</CardTitle>
        <CardDescription>Booked for June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Explore the City of Light with our curated travel guides and recommendations.
        </p>
      </CardContent>
    </Card>
  );
}

export function BadgeShowcase() {
  return (
    <div className="space-x-2 space-y-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="accent">Featured</Badge>
      <Badge variant="destructive">Sold Out</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  );
}

export function InputShowcase() {
  return (
    <div className="space-y-4 max-w-xs">
      <Input placeholder="Destination" />
      <Input type="email" placeholder="Email address" />
      <Input type="date" />
      <Input disabled placeholder="Disabled" />
    </div>
  );
}

export function ProgressShowcase() {
  return (
    <div className="space-y-4 max-w-xs">
      <div>
        <p className="text-sm mb-2">25%</p>
        <Progress value={25} />
      </div>
      <div>
        <p className="text-sm mb-2">50%</p>
        <Progress value={50} />
      </div>
      <div>
        <p className="text-sm mb-2">100%</p>
        <Progress value={100} />
      </div>
    </div>
  );
}

export function TabsShowcase() {
  return (
    <Tabs defaultValue="flights" className="w-full max-w-sm">
      <TabsList className="w-full">
        <TabsTrigger value="flights">Flights</TabsTrigger>
        <TabsTrigger value="hotels">Hotels</TabsTrigger>
        <TabsTrigger value="activities">Activities</TabsTrigger>
      </TabsList>
      <TabsContent value="flights">
        <Card>
          <CardContent className="pt-6">
            Browse available flights to your destination
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="hotels">
        <Card>
          <CardContent className="pt-6">
            Find and compare hotel options
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="activities">
        <Card>
          <CardContent className="pt-6">
            Discover activities and attractions
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

export function SelectShowcase() {
  return (
    <Select>
      <SelectTrigger className="w-32">
        <SelectValue placeholder="Select destination" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="paris">Paris</SelectItem>
        <SelectItem value="tokyo">Tokyo</SelectItem>
        <SelectItem value="newyork">New York</SelectItem>
        <SelectItem value="dubai">Dubai</SelectItem>
      </SelectContent>
    </Select>
  );
}
