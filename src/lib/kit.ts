// lib/kit.ts
const API_KEY = import.meta.env.VITE_CONVERTKIT_API_KEY;
const FORM_ID = import.meta.env.VITE_CONVERTKIT_FORM_ID;

interface KitSubscriber {
  email: string;
  firstName?: string;
  tags?: string[];
}

export async function subscribeToKit(subscriber: KitSubscriber) {
  if (!API_KEY || !FORM_ID) {
    console.error('❌ Missing Kit configuration');
    throw new Error('Kit configuration is missing.');
  }

  try {
    console.log('📧 Subscribing:', subscriber.email);

    // STEP 1: Create the subscriber with 'active' state (bypasses email verification!)
    const createResponse = await fetch(
      'https://api.kit.com/v4/subscribers',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Kit-Api-Key': API_KEY,
        },
        body: JSON.stringify({
          email_address: subscriber.email,
          first_name: subscriber.firstName || '',
          state: 'active', // ← This bypasses email verification!
        }),
      }
    );

    const createData = await createResponse.json();

    if (!createResponse.ok) {
      // If subscriber already exists, that's fine
      if (createResponse.status === 409) {
        console.log('ℹ️ Subscriber already exists, skipping creation');
      } else {
        console.error('❌ Create subscriber error:', createData);
        throw new Error(createData.errors?.[0]?.message || 'Failed to create subscriber');
      }
    } else {
      console.log('✅ Subscriber created (active state - no verification needed)');
    }

    // STEP 2: Add subscriber to form
    const formResponse = await fetch(
      `https://api.kit.com/v4/forms/${FORM_ID}/subscribers`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Kit-Api-Key': API_KEY,
        },
        body: JSON.stringify({
          email_address: subscriber.email,
          source: 'website-popup',
          referrer: window.location.href,
        }),
      }
    );

    const formData = await formResponse.json();

    if (!formResponse.ok) {
      // If already subscribed to form, that's fine
      if (formResponse.status === 409) {
        console.log('ℹ️ Already subscribed to this form');
      } else {
        console.error('❌ Add to form error:', formData);
        throw new Error(formData.errors?.[0]?.message || 'Failed to add to form');
      }
    } else {
      console.log('✅ Added to form (no verification required)');
    }

    // STEP 3: Add tags if provided
    if (subscriber.tags && subscriber.tags.length > 0) {
      // Get the subscriber ID
      const lookupResponse = await fetch(
        `https://api.kit.com/v4/subscribers?email_address=${encodeURIComponent(subscriber.email)}`,
        {
          headers: {
            'X-Kit-Api-Key': API_KEY,
          },
        }
      );
      
      const lookupData = await lookupResponse.json();
      const subscriberId = lookupData.subscribers?.[0]?.id;
      
      if (subscriberId) {
        // Add tags to subscriber
        const tagResponse = await fetch(
          `https://api.kit.com/v4/subscribers/${subscriberId}/tags`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Kit-Api-Key': API_KEY,
            },
            body: JSON.stringify({
              tag_names: subscriber.tags,
            }),
          }
        );
        
        if (tagResponse.ok) {
          console.log('✅ Tags added:', subscriber.tags);
        }
      }
    }

    return { 
      success: true, 
      message: 'Subscribed successfully! No email verification needed.'
    };

  } catch (error) {
    console.error('❌ Kit subscription error:', error);
    throw error;
  }
}