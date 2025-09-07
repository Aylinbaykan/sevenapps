/* import { Stack } from "expo-router";
//import 'nativewind/css';
export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="details/[id]" options={{ title: "Video Details" }} />
    </Stack>
  );
}
 */

import { Stack } from "expo-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient"; // ← yeni

export default function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="details/[id]" options={{ title: "Video Details" }} />
        {/* video-player sayfan varsa orası zaten route ile çalışıyor */}
      </Stack>
    </QueryClientProvider>
  );
}
