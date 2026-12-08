// "What We Made" — the Rod's Pawz line, 2003–2008, kept for the memories.
// Nothing here is for sale. To add a photo, drop it in /public/images and set `image`.

export type Made = {
  name: string;
  blurb: string;
  details?: string[];
  image?: string; // filename in /public/images
  imageAlt?: string;
};

export const made: Made[] = [
  {
    name: "Bag of Pawz",
    blurb:
      "RP’s original homemade organic dog treats, baked in Newmarket and tied off with a hand-lettered tag. Peanut Butter, Chicken & Rice and Vegetarian.",
    details: ["Organic rolled oats, organic flours, cage-free eggs", "Chicken & Rice made with organic free-range chicken broth"],
    image: "bag-of-pawz.jpg",
    imageAlt: "Clear bag of Rod's Pawz homemade organic dog treats with the RP paw label",
  },
  {
    name: "Rod’s Rewards",
    blurb:
      "“Just as good as the original but bite-sized for the guy in training or the smaller friend.” Same three flavors, small squares.",
    image: "rods-rewards.jpg",
    imageAlt: "Bag of Rod's Rewards organic training treats with a blue paw label",
  },
  {
    name: "Make Your Own Pawz Mix",
    blurb:
      "RP’s organic dry ingredients in a very cool burlap bag, with a dog-bone cookie cutter tied on top. Just add water. Made 18–24 treats, and a lot of school fundraisers.",
    image: "treat-label.jpg",
    imageAlt: "Rod's Pawz label art with treats around the RP paw",
  },
  {
    name: "Doggie Gift Baskets",
    blurb:
      "New puppy? Birthday? Or just for being a good boy? Dog-bone-shaped wicker and wire baskets packed with treats, a bandana, a Frisbee and seasonal toys tied up in ribbon.",
  },
  {
    name: "Bandanas & Frisbees",
    blurb:
      "Paw-printed triangle bandanas, drawn for us by our friend Glenn Reid of Reid Illustration & Design.",
    image: "bandana.jpg",
    imageAlt: "Illustration of a yellow Rod's Pawz bandana covered in black paw prints",
  },
  {
    name: "Caps & Tees",
    blurb: "Pigment-dyed caps and long and short tees with the RP paw, for the humans at the other end of the leash.",
  },
  {
    name: "Pampered Pet Spa",
    blurb: "Organic pet shampoo and Auntie Robin’s 100% organic catnip, because the cats wanted in too.",
  },
];
