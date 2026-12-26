import { PROFILE_BY_ID } from '../data/profiles';
import { ProfilePage } from './ProfilePage';

export function DeepSeekPage() {
  return <ProfilePage profile={PROFILE_BY_ID.deepseek} />;
}
