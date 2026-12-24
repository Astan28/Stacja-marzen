import configPromise from '@payload-config'
import { getPayload } from 'payload'

/** Every review, in the order set in the admin panel. */
export const getReviews = async () => {
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'reviews',
    sort: 'order',
    depth: 0,
    limit: 0,
    overrideAccess: false,
  })

  return docs
}
