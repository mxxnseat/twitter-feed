function(ctx) {
  userId: ctx.identity.id,
  customData: {},
  traits: {
    email: ctx.identity.traits.email,
  },
}