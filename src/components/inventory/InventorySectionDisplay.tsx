import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Item {
  id: string;
  name?: string; // For skills
  title?: string; // For certifications, activities
  icon?: string; // For tools (emoji)
  emoji?: string; // For certifications, activities
  description?: string; // For skills, tools, activities
  type?: string; // For skills, activities
  level?: string; // For skills
  issuingBody?: string; // For certifications
  date?: string; // For certifications, activities
  category?: string; // For tools
  url?: string; // For certifications
}

interface InventorySectionDisplayProps {
  id: string;
  title: string;
  sectionEmoji: string;
  items: Item[];
  itemType: 'skill' | 'tool' | 'certification' | 'activity';
}

const ItemCard: React.FC<{item: Item, itemType: InventorySectionDisplayProps['itemType']}> = ({ item, itemType }) => {
  const name = item.name || item.title || "N/A";
  const icon = item.icon || item.emoji;

  return (
    <Card className="h-full hover:shadow-md transition-shadow duration-200 bg-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold font-headline">
            {icon && <span className="mr-2 text-xl" role="img" aria-label={`${name} icon`}>{icon}</span>}
            {name}
          </CardTitle>
          {item.type && <Badge variant="secondary" className="capitalize text-xs">{item.type}</Badge>}
        </div>
        {itemType === 'tool' && item.category && (
          <CardDescription className="text-xs text-primary">{item.category}</CardDescription>
        )}
        {itemType === 'certification' && item.issuingBody && (
           <CardDescription className="text-xs text-muted-foreground">{item.issuingBody} - {item.date}</CardDescription>
        )}
         {itemType === 'activity' && item.date && (
           <CardDescription className="text-xs text-muted-foreground">{item.date}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {item.description && <p className="text-sm text-muted-foreground mb-2">{item.description}</p>}
        {itemType === 'skill' && item.level && (
          <p className="text-xs">Level: <Badge variant="outline" className="text-xs">{item.level}</Badge></p>
        )}
        {itemType === 'certification' && item.url && (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">
            View Credential
          </a>
        )}
      </CardContent>
    </Card>
  );
};


export default function InventorySectionDisplay({ id, title, sectionEmoji, items, itemType }: InventorySectionDisplayProps) {
  return (
    <section id={id} className="py-10 md:py-12 scroll-mt-20">
      <div className="text-left mb-8">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">
          {title} <span role="img" aria-label={`${title} emoji`}>{sectionEmoji}</span>
        </h2>
      </div>
      {items.length > 0 ? (
        <div className={`grid grid-cols-1 gap-6 ${itemType === 'skill' ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {items.map((item) => (
            <ItemCard key={item.id} item={item} itemType={itemType} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">No {title.toLowerCase()} added yet. This section is still cooking!</p>
      )}
    </section>
  );
}
