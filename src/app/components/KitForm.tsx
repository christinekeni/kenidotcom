// app/components/KitForm.tsx
import { useEffect, useRef } from "react";

interface KitFormProps {
  formId: string; // Your Kit form ID
  className?: string;
}

export function KitForm({ formId, className = "" }: KitFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Kit's form script
    const script = document.createElement("script");
    script.src = `https://app.kit.com/forms/${formId}/subscriptions.js`;
    script.async = true;
    script.dataset.formId = formId;
    
    if (containerRef.current) {
      containerRef.current.appendChild(script);
    }

    return () => {
      if (containerRef.current) {
        const scriptElement = containerRef.current.querySelector('script');
        if (scriptElement) {
          scriptElement.remove();
        }
      }
    };
  }, [formId]);

  return (
    <div 
      ref={containerRef} 
      className={className}
      data-form-id={formId}
    />
  );
}