import {cloudError, cloudUser, supabase} from './client';
import {uploadWorkspaceAsset} from './records';

export const posterTypes = 'image/jpeg,image/png,image/webp';

export async function uploadStoryPoster(file) {
  if (!posterTypes.split(',').includes(file.type) || !file.size || file.size > 4_000_000) {
    throw Error('Choose a JPEG, PNG or WebP image up to 4 MB.');
  }
  const user = await cloudUser();
  if (!user) throw Error('Sign in to upload a story poster.');
  return uploadWorkspaceAsset(file, user.id);
}

export async function storyPosterUrls(paths) {
  if (!paths.length) return {};
  const {data, error} = await supabase.storage.from('workspace-assets').createSignedUrls(paths, 3600);
  if (error) throw cloudError(error);
  return Object.fromEntries(data.filter(item => item.signedUrl).map(item => [item.path, item.signedUrl]));
}
