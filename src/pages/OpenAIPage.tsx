import { PROFILE_BY_ID } from '../data/profiles';
import { ProfilePage } from './ProfilePage';

export function OpenAIPage() {
  return <ProfilePage profile={PROFILE_BY_ID.openai} />;
}
