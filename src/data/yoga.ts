export const passes = {
  columns: ["Single class", "5 classes", "12 classes"],
  rows: [
    { label: "Foreigner", prices: ["110K", "500K", "1.100K"] },
    { label: "KITAS holder", prices: ["100K", "450K", "990K"] },
    { label: "Indonesian", prices: ["88K", "400K", "880K"] },
  ],
};

export const styles = [
  { name: "Ashtanga Vinyasa", text: "Breath and movement in one steady flow, with attention to alignment." },
  { name: "Vinyasa Power", text: "A strong, continuous sequence driven by the breath." },
  { name: "Vinyasa Flow", text: "Breath-led movement with deeper awareness in each posture." },
  { name: "Creative Power", text: "A gentle-paced morning practice to wake up body and mind." },
  { name: "Hatha Yoga", text: "Breath-focused class to energise the body and clear the head." },
  { name: "Hatha Cakra", text: "Simple postures and deep breathing to balance the seven cakras." },
  { name: "Anti Gravity", text: "Yoga, acrobatics and dance in a hammock. Great for backbends and inversions." },
];

const t = (file: string) => `/contents/media/instructor/${file}`;

export const groupPhoto = t("img1278-1bfedc7762.jpg");

// Most portraits are circle cut-outs; the full-studio shots get a focus point so the circle frames the face.
type Teacher = { name: string; photo: string; focus?: { x: number; y: number; zoom: number } };

export const teachers: Teacher[] = [
  { name: "Astra", photo: t("astra-95c7ece4cd.jpg"), focus: { x: 47, y: 50, zoom: 2.3 } },
  { name: "Aline", photo: t("aline-e669762634.jpg"), focus: { x: 57, y: 50, zoom: 2.2 } },
  { name: "Ari", photo: t("ari-4158a09909.jpg"), focus: { x: 48, y: 50, zoom: 2.2 } },
  { name: "Mano Hara", photo: t("15838c75-351e-4935-85c4-4aaadf87-38d70df4ff.jpg") },
  { name: "Diaz", photo: t("d8fb375a-f198-4f00-bd20-b52248bc-150ca6348c.jpg") },
  { name: "Sida", photo: t("76213ebc-2bf1-48ea-99a9-70870343-0d1e5da9a6.jpg") },
  { name: "Shandy Nug", photo: t("7e8569ea-0dc0-4308-b41f-8ac4d530-ab1b75c982.jpg") },
  { name: "Yuni", photo: t("9713bbe6-5513-47ad-8f2d-1a0c2d3f-3400643b30.jpg") },
  { name: "Nina", photo: t("89496a56-eafc-4b38-a8fc-573989f1-3f94d8490a.jpg") },
  { name: "Vicky", photo: t("mbk-luh-b2b7954bd8.jpg") },
  { name: "Ani Mirawati", photo: t("9e50cc9c-fe34-44d1-b58a-aa098d2d-c77015faf1.jpg") },
  { name: "Julie", photo: t("julie-9343f50411.jpeg"), focus: { x: 47, y: 40, zoom: 1.8 } },
];

export const videoId = "Te7j0b5DgJA";
