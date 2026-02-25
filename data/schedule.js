window.PANKAJ_BOOKING_DATA = {
  waNumber: "491742410616",
  sheetsEndpointUrl: "SHEETS_ENDPOINT_URL",
  stripeLinks: {
    trial: "STRIPE_LINK_TRIAL",
    dropin: "STRIPE_LINK_DROPIN",
    card10: "STRIPE_LINK_10ER",
    monthly: "STRIPE_LINK_MONTHLY",
    monthlyXxl: "STRIPE_LINK_XXL",
    quarterly: "STRIPE_LINK_QUARTERLY",
    health: "STRIPE_LINK_HEALTH"
  },
  products: [
    {
      id: "trial",
      label: "Trial Pass (3 classes)",
      priceLabel: "€43",
      note: "New customers"
    },
    {
      id: "dropin",
      label: "Drop-in",
      priceLabel: "€25"
    },
    {
      id: "card10",
      label: "10er Card",
      priceLabel: "€205"
    },
    {
      id: "monthly",
      label: "Monthly",
      priceLabel: "€88"
    },
    {
      id: "monthlyXxl",
      label: "Monthly XXL",
      priceLabel: "€124"
    },
    {
      id: "quarterly",
      label: "Quarterly",
      priceLabel: "€295"
    },
    {
      id: "health",
      label: "Health Yoga",
      priceLabel: "€25"
    }
  ],
  dayOrder: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
  dayLabels: {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday"
  },
  shortDayLabels: {
    mon: "Mon",
    tue: "Tue",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    sun: "Sun"
  },
  timeRows: ["11:00-12:30", "18:00-19:30", "20:00-21:30"],
  flagNotes: {
    "*": "Price varies – confirm",
    "**": "Not open class; only after approval; not suitable for trial",
    "***": "Not suitable for Beginner I"
  },
  classes: [
    {
      id: "mon-1100-beginners",
      day: "mon",
      time: "11:00-12:30",
      name: "Beginners",
      flags: ["*"]
    },
    {
      id: "sat-1100-yoga-special",
      day: "sat",
      time: "11:00-12:30",
      name: "Yoga Special",
      flags: ["***"]
    },
    {
      id: "sun-1100-yoga-for-all",
      day: "sun",
      time: "11:00-12:30",
      name: "Yoga for all",
      flags: ["*"]
    },
    {
      id: "mon-1800-intermediate-1",
      day: "mon",
      time: "18:00-19:30",
      name: "Intermediate I",
      flags: []
    },
    {
      id: "tue-1800-beginners-2",
      day: "tue",
      time: "18:00-19:30",
      name: "Beginners II",
      flags: []
    },
    {
      id: "wed-1800-intermediate-1-2",
      day: "wed",
      time: "18:00-19:30",
      name: "Intermediate I+II",
      flags: []
    },
    {
      id: "thu-1800-womens-health",
      day: "thu",
      time: "18:00-19:30",
      name: "Women’s Health",
      flags: []
    },
    {
      id: "fri-1800-intermediate-3",
      day: "fri",
      time: "18:00-19:30",
      name: "Intermediate III",
      flags: []
    },
    {
      id: "mon-2000-beginners-3",
      day: "mon",
      time: "20:00-21:30",
      name: "Beginners III",
      flags: []
    },
    {
      id: "tue-2000-basic-beginners",
      day: "tue",
      time: "20:00-21:30",
      name: "Basic Beginners",
      flags: []
    },
    {
      id: "wed-2000-beginners-1",
      day: "wed",
      time: "20:00-21:30",
      name: "Beginners I",
      flags: []
    },
    {
      id: "thu-2000-beginners-3",
      day: "thu",
      time: "20:00-21:30",
      name: "Beginners III",
      flags: []
    },
    {
      id: "fri-2000-health-yoga",
      day: "fri",
      time: "20:00-21:30",
      name: "Health Yoga",
      flags: ["**"]
    }
  ]
};
