// Simulate the LLM Generation for now since we don't have the user's API key
export async function generateScript({ topic, tone, duration, audience }) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        hook: "Arrête de scroller ! Ce que je vais te dire va changer ta vie.",
        body: [
          `L'IA ne te remplacera pas, mais quelqu'un qui utilise l'IA le fera. C'est la dure réalité.`,
          `Regarde les outils comme ChatGPT ou Copilot. Ils divisent par 3 le temps de travail sur des tâches répétitives.`,
          `Le vrai talent aujourd'hui : c'est de savoir prompter l'IA pour obtenir exactement ce que tu veux.`
        ],
        cta: "Dis-moi en commentaire si tu penses que l'IA est une menace ou une opportunité.",
        hashtags: ["#ia", "#developpeur", "#tech", "#futur", "#productivite"]
      });
    }, 1500); // simulate network delay
  });
}
