import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://emlmfgzrpxprctqddull.supabase.co";
const supabaseKey = "sb_publishable_7w0ELKuyg8jKJON9qPkqyw_u5x8RIJl";

export const supabase = createClient(supabaseUrl, supabaseKey);
