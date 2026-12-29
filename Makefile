.DEFAULT_GOAL := help

include makes/product.mk

ifneq ($(filter bijux-std-checks,$(MAKECMDGOALS)),)
include makes/standards.mk
endif
