import { PROFILE_BY_ID } from '../data/profiles';
import { ProfilePage } from './ProfilePage';

export function XAIPage() {
  return <ProfilePage profile={PROFILE_BY_ID.xai} />;
}
