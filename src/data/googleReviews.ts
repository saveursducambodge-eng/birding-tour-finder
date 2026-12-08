export interface GoogleReview {
  id: string;
  authorName: string;
  authorUrl?: string;
  profilePhotoUrl?: string;
  rating: number;
  publishTime: string;
  text: string;
}

export const googleBusiness = {
  name: "Pearaing Biodiversity Conservation Center",
  placeId: "ChIJ903dgiofEDEREUPCW-iZF4w",
  rating: 4.2,
  reviewCount: 63,
  verifiedAt: "2026-12-08",
  reviewsUrl: "https://maps.google.com/?cid=10094706313025176337",
  // Exact Google search destination supplied by the owner on 8 December 2026 for the
  // "Read All Reviews" button. Kept out of the synced snapshot so refreshes cannot move it.
  readAllReviewsUrl: "https://www.google.com/search?sca_esv=6a5384053a87de77&rlz=1C1FKPE_enKH1138KH1140&sxsrf=AKL5yDgGF2HWinmqfXusXy05nodgFR2TTQ:1796728495886&q=Pearaing+Biodiversity+Conservation+Center&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c1SH4chtVk42njAt15PXMr2bylPiE26XdU6y0bCV9jP-fcLPJoSz-2Xw7DfVLnzunWWq1v3Acp_bXveFguTLTpBpW-VJ-TR9BYBldiBw1IA_BhIrABhpkMopeuVLMAYeQtUj7J4%3D&sa=X&sqi=2&ved=2ahUKEwi_1oSe18OYAxWhk1YBHX38L_sQmJ0LegQIMxAA&biw=1280&bih=585&dpr=1.5",
  writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJ903dgiofEDEREUPCW-iZF4w",
};

// Verbatim original text and attribution from the confirmed business's authorized
// Google Places API response on 8 December 2026. No invented or edited reviews.
export const googleReviews: GoogleReview[] = [
  {
    id: "places/ChIJ903dgiofEDEREUPCW-iZF4w/reviews/Ci9DQUlRQUNvZENodHljRjlvT2tOUFRsVktSRlZyV1ZabGVuQldWblZKZUVOYWFtYxAB",
    authorName: "Paige Webb",
    authorUrl: "https://www.google.com/maps/contrib/107874025244085629240/reviews",
    profilePhotoUrl: "https://lh3.googleusercontent.com/a/ACg8ocLXQ4vFF7RKx1f8v2zG_4St27r9xoXOgNwI3VZzUfsbTEJSMw=s128-c0x00000000-cc-rp-mo-ba2",
    rating: 5,
    publishTime: "2026-09-06T09:49:32.789771607Z",
    text: "I had the best time talking about birds and conservation and basking in the beauty of preserved nature. I took some lovely photos even though it was during off season it was choc full of birds.",
  },
  {
    id: "places/ChIJ903dgiofEDEREUPCW-iZF4w/reviews/Ci9DQUlRQUNvZENodHljRjlvT21ad1JHcEpRWE13UlhsNGFWWTNkamw1YjA5M1FWRRAB",
    authorName: "BuzzingBoba",
    authorUrl: "https://www.google.com/maps/contrib/107505484082335784323/reviews",
    profilePhotoUrl: "https://lh3.googleusercontent.com/a-/ALV-UjV0VLk0PvdTHBzqNoleLvHAFEGENVVli0NLzC0i3gNLWg3BGgDg=s128-c0x00000000-cc-rp-mo-ba4",
    rating: 5,
    publishTime: "2026-06-25T05:59:51.693008391Z",
    text: "Truly an amazing experience! Thank you to Mr Somnang for being an amazing guide. We learned so much and saw lots of birds! Super knowledgeable. Highly recommended!",
  },
  {
    id: "places/ChIJ903dgiofEDEREUPCW-iZF4w/reviews/Ci9DQUlRQUNvZENodHljRjlvT2xGWVNEZE5hM05VUm5aaGJ6SjFjVkU0VTFjelkxRRAB",
    authorName: "Star Sullivan",
    authorUrl: "https://www.google.com/maps/contrib/115854933017690704938/reviews",
    profilePhotoUrl: "https://lh3.googleusercontent.com/a-/ALV-UjXzc0SP0KkPUBq9AJLBkL3OsxUq53yFwAJ-we_ykNEb336w0D3o=s128-c0x00000000-cc-rp-mo-ba6",
    rating: 5,
    publishTime: "2026-08-07T11:52:43.018185495Z",
    text: "Amazing location, definitely worth a trip, late day great sunset, extremely relaxing, compelling photography opportunities has a certain uniqueness compared to some of the other locations. Lotta birds.",
  },
  {
    id: "places/ChIJ903dgiofEDEREUPCW-iZF4w/reviews/Ci9DQUlRQUNvZENodHljRjlvT20xNFdsRnRVRWxIVmpBMWRWTTVlalV4T1U0eVVVRRAB",
    authorName: "Travel And Tour With Smarty (Smarty)",
    authorUrl: "https://www.google.com/maps/contrib/111890412518298412310/reviews",
    profilePhotoUrl: "https://lh3.googleusercontent.com/a-/ALV-UjWolpXpdJfRIlrUoiAxcH7FcmhLbxtmvp6ExGvMHUICo-J-84Mbeg=s128-c0x00000000-cc-rp-mo-ba5",
    rating: 5,
    publishTime: "2026-04-27T04:53:56.497676356Z",
    text: "Yes. Yes. We had a great time to visited this place. Very nice and if you are in Siem Reap city during your holiday then try this. I can bring you around also.",
  },
  {
    id: "places/ChIJ903dgiofEDEREUPCW-iZF4w/reviews/Ci9DQUlRQUNvZENodHljRjlvT2t0aU1GZHNialJUVmsweFNYZDBiRzVIV1hCNFgzYxAB",
    authorName: "Ajay Patel",
    authorUrl: "https://www.google.com/maps/contrib/118232941019577644589/reviews",
    profilePhotoUrl: "https://lh3.googleusercontent.com/a-/ALV-UjUiLnqTi5m5KphF_70KB1clkyoRtULi8wQjJU-2tEW5kg8fSAIp9Q=s128-c0x00000000-cc-rp-mo-ba3",
    rating: 5,
    publishTime: "2026-08-23T22:05:48.210698019Z",
    text: "Sam is the man!! This place was a must see on my trip to Siem Reap! He was so knowledgeable and kind. His hospitality during the tour, was unmatched. The birds were amazing! I can’t wait to come back and do this again!",
  },
];
