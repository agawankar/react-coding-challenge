export const permissions = [
  {
    id: 'content',
    label: 'Content',
    children: [
      {
        id: 'posts',
        label: 'Posts',
        children: [
          { id: 'posts-read', label: 'Read posts' },
          { id: 'posts-write', label: 'Write posts' },
        ],
      },
      { id: 'comments', label: 'Moderate comments' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing',
    children: [
      { id: 'invoices', label: 'View invoices' },
      { id: 'refunds', label: 'Issue refunds' },
    ],
  },
]

export const getLeafIds = (node) => (node.children ? node.children.flatMap(getLeafIds) : [node.id])
